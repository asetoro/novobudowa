"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";

export type ProcessMode = "2d" | "3d";

type SceneApi = {
  setActive: (index: number) => void;
  setMode: (mode: ProcessMode) => void;
};

const MODEL_URL = "/models/home_export.glb";
const SCENE_TEXTURE = "/models/Scene_Texture.webp";
const FLOOR_TEXTURE = "/models/Floor_Texture.webp";
const ENV_MAP = "/models/envMap_1.hdr";

export default function ProcessScene({
  active,
  mode,
}: {
  active: number;
  mode: ProcessMode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<SceneApi | null>(null);
  const activeRef = useRef(active);
  const modeRef = useRef(mode);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  activeRef.current = active;
  modeRef.current = mode;

  useEffect(() => {
    apiRef.current?.setActive(active);
  }, [active]);

  useEffect(() => {
    apiRef.current?.setMode(mode);
  }, [mode]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let group: THREE.Group | null = null;
    let raf = 0;
    let inView = true;
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;
    let textures: THREE.Texture[] = [];
    let clock: THREE.Clock | null = null;

    let currentMode: ProcessMode = modeRef.current;
    let targetRotation = -0.24 + (activeRef.current - 2.5) * 0.012;
    let camera3d = new THREE.Vector3();
    let look3d = new THREE.Vector3();
    let camera2d = new THREE.Vector3();
    let look2d = new THREE.Vector3();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const start = async () => {
      try {
        const width = host.clientWidth || 760;
        const height = host.clientHeight || 520;

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.92;
        renderer.domElement.className = "process__canvas";
        host.appendChild(renderer.domElement);

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 200);

        const textureLoader = new THREE.TextureLoader();
        const [sceneTexture, floorTexture, envMap] = await Promise.all([
          textureLoader.loadAsync(SCENE_TEXTURE),
          textureLoader.loadAsync(FLOOR_TEXTURE),
          new RGBELoader().loadAsync(ENV_MAP),
        ]);

        if (disposed) {
          sceneTexture.dispose();
          floorTexture.dispose();
          envMap.dispose();
          return;
        }

        sceneTexture.flipY = false;
        sceneTexture.colorSpace = THREE.SRGBColorSpace;
        floorTexture.flipY = false;
        floorTexture.colorSpace = THREE.SRGBColorSpace;
        envMap.mapping = THREE.EquirectangularReflectionMapping;
        textures = [sceneTexture, floorTexture, envMap];

        const sceneMaterial = new THREE.MeshBasicMaterial({
          map: sceneTexture,
          color: new THREE.Color("#f2ede6"),
        });
        const floorMaterial = new THREE.MeshBasicMaterial({
          map: floorTexture,
          color: new THREE.Color("#d6cec5"),
        });
        const glassMaterial = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color("rgb(245,245,245)"),
          transparent: true,
          opacity: 0.8,
          roughness: 0,
          metalness: 0,
          depthWrite: false,
          envMap,
          envMapIntensity: 0.5,
          clearcoat: 0.5,
          thickness: 0.03,
          ior: 1.65,
          transmission: 1,
          reflectivity: 0.1,
        });

        const draco = new DRACOLoader();
        draco.setDecoderPath("/draco/");
        const gltf = await new GLTFLoader()
          .setDRACOLoader(draco)
          .loadAsync(MODEL_URL);

        if (disposed) {
          draco.dispose();
          return;
        }

        const nodePositions: Record<string, [number, number, number]> = {
          Scene_1: [-0.10172, 0.26905, 0.19061],
          Glass003: [0, 0, 0.00156],
          Glass004: [0, 0, -0.00104],
          Glass002: [0, 0, 0.00104],
        };

        gltf.scene.traverse((object) => {
          const mesh = object as THREE.Mesh;
          if (!mesh.isMesh) return;
          const name = mesh.name;
          mesh.material =
            name === "Floor"
              ? floorMaterial
              : name.startsWith("Glass")
                ? glassMaterial
                : sceneMaterial;
          const position = nodePositions[name];
          if (position) mesh.position.set(...position);
          mesh.frustumCulled = false;
        });

        group = new THREE.Group();
        group.add(gltf.scene);
        group.rotation.y = -0.24;
        scene.add(group);
        group.updateMatrixWorld(true);

        /* Frame the house cluster (not the huge baked floor plane). */
        const houseMesh = gltf.scene.getObjectByName("Scene_1");
        const initialFocus = new THREE.Box3().setFromObject(
          houseMesh ?? gltf.scene,
        );
        const initialFocusSize = initialFocus.getSize(new THREE.Vector3());
        const scale = 10 / Math.max(initialFocusSize.x, initialFocusSize.z);
        group.scale.setScalar(scale);
        group.updateMatrixWorld(true);

        let wholeBox = new THREE.Box3().setFromObject(group);
        let focusBox = new THREE.Box3().setFromObject(houseMesh ?? gltf.scene);
        let focusSize = focusBox.getSize(new THREE.Vector3());

        group.position.set(
          -(focusBox.min.x + focusBox.max.x) / 2,
          -wholeBox.min.y,
          -(focusBox.min.z + focusBox.max.z) / 2,
        );
        group.updateMatrixWorld(true);

        wholeBox = new THREE.Box3().setFromObject(group);
        focusBox = new THREE.Box3().setFromObject(houseMesh ?? gltf.scene);
        focusSize = focusBox.getSize(new THREE.Vector3());
        const focusCenter = focusBox.getCenter(new THREE.Vector3());

        const fov = (camera.fov * Math.PI) / 180;
        const aspect = width / height;
        const distanceWidth = focusSize.x / 2 / (Math.tan(fov / 2) * aspect);
        const distanceHeight = focusSize.y / 2 / Math.tan(fov / 2);
        const distance =
          Math.max(distanceWidth, distanceHeight) * 1.16 + focusSize.z * 0.08;

        camera3d = new THREE.Vector3(
          distance * 0.18,
          focusSize.y * 0.45 + distance * 0.2,
          distance * 0.92,
        );
        look3d = new THREE.Vector3(0, focusCenter.y, 0);
        camera2d = new THREE.Vector3(
          focusSize.x * 0.02,
          distance * 1.3 + focusCenter.y,
          distance * 0.22,
        );
        look2d = new THREE.Vector3(0, focusCenter.y, 0);

        camera.position.copy(camera3d);
        camera.lookAt(look3d);

        const applyMode = (nextMode: ProcessMode) => {
          currentMode = nextMode;
          host.dataset.mode = nextMode;
          host.classList.toggle("is-2d", nextMode === "2d");
          if (renderer && scene && camera) {
            camera.position.copy(nextMode === "2d" ? camera2d : camera3d);
            camera.lookAt(nextMode === "2d" ? look2d : look3d);
            renderer.render(scene, camera);
          }
        };

        apiRef.current = {
          setActive(index: number) {
            targetRotation = -0.24 + (index - 2.5) * 0.012;
          },
          setMode(nextMode: ProcessMode) {
            applyMode(nextMode);
          },
        };

        apiRef.current.setActive(activeRef.current);
        applyMode(modeRef.current);

        /* Render at least one frame even if rAF is throttled/offscreen. */
        if (reducedMotion) {
          group.rotation.y = targetRotation;
          camera.position.copy(currentMode === "2d" ? camera2d : camera3d);
          camera.lookAt(currentMode === "2d" ? look2d : look3d);
        }
        renderer.render(scene, camera);
        renderer.render(scene, camera);

        clock = new THREE.Clock();

        const tick = () => {
          if (disposed || !renderer || !scene || !camera || !group) return;
          raf = requestAnimationFrame(tick);
          if (!inView) return;

          if (reducedMotion) {
            group.rotation.y = targetRotation;
          } else {
            const idle = Math.sin(clock!.elapsedTime * 0.24) * 0.035;
            group.rotation.y +=
              (targetRotation + idle - group.rotation.y) * 0.055;
          }

          const targetCamera = currentMode === "2d" ? camera2d : camera3d;
          const targetLook = currentMode === "2d" ? look2d : look3d;

          if (reducedMotion) {
            camera.position.copy(targetCamera);
          } else {
            camera.position.lerp(targetCamera, 0.07);
          }
          camera.lookAt(targetLook);
          renderer.render(scene, camera);
        };

        setStatus("ready");
        tick();

        const resize = () => {
          if (!renderer || !camera || !scene || !host) return;
          const nextWidth = host.clientWidth;
          const nextHeight = host.clientHeight;
          if (!nextWidth || !nextHeight) return;
          renderer.setSize(nextWidth, nextHeight, false);
          camera.aspect = nextWidth / nextHeight;
          camera.updateProjectionMatrix();
          renderer.render(scene, camera);
        };

        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);

        intersectionObserver = new IntersectionObserver(
          ([entry]) => {
            inView = entry.isIntersecting;
            if (inView && renderer && scene && camera) {
              renderer.render(scene, camera);
            }
          },
          { threshold: 0.01 },
        );
        intersectionObserver.observe(host);

        draco.dispose();
      } catch (error) {
        console.error("NOVOBUDOWA process scene failed", error);
        if (!disposed) setStatus("error");
      }
    };

    start();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      apiRef.current = null;
      scene?.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.geometry?.dispose();
          const materials = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];
          materials.forEach((material) => material?.dispose());
        }
      });
      textures.forEach((texture) => texture.dispose());
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return (
    <div
      className="process__scene"
      ref={hostRef}
      role="img"
      aria-label="Interaktywna wizualizacja procesu współpracy NOVOBUDOWA"
    >
      {status !== "ready" && (
        <div
          className={`process__loader ${status === "error" ? "is-error" : ""}`}
          aria-hidden="true"
        >
          <span className="process__loader-bar" />
        </div>
      )}
    </div>
  );
}
