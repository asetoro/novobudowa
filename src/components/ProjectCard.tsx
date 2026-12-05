"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Project } from "@/data/site";
import { Arrow } from "./icons";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovering, setHovering] = useState(false);

  const play = () => {
    setHovering(true);
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => undefined);
  };

  const stop = () => {
    setHovering(false);
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  return (
    <article
      className={`project-card ${hovering ? "is-hovering" : ""}`}
      onMouseEnter={play}
      onMouseLeave={stop}
    >
      <div className="project-card__top">
        <span className="project-card__num">
          {String(index + 1).padStart(2, "0")}
        </span>
        <ul className="project-card__tags">
          {project.filters.map((filter) => (
            <li key={filter}>{filter}</li>
          ))}
        </ul>
      </div>

      <Link
        href={`/realizacje/${project.slug}`}
        className="project-card__media"
        aria-label={`Realizacja: ${project.title}`}
      >
        <Image
          src={project.cover}
          alt={project.title}
          fill
          sizes="(max-width: 900px) 90vw, 34vw"
          className="project-card__image"
        />
        <video
          ref={videoRef}
          src={project.video}
          muted
          loop
          playsInline
          preload="none"
          className="project-card__video"
          aria-hidden="true"
        />
        <span className="project-card__cta">
          zobacz realizację
          <Arrow />
        </span>
      </Link>

      <div className="project-card__bottom">
        <h3>{project.title}</h3>
        <p>
          {project.location} · {project.project}
        </p>
      </div>
    </article>
  );
}
