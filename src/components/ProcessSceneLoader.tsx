"use client";

import dynamic from "next/dynamic";
import type { ProcessMode } from "./ProcessScene";

const Scene = dynamic(() => import("./ProcessScene"), {
  ssr: false,
  loading: () => (
    <div className="process__scene" aria-hidden="true">
      <div className="process__loader">
        <span className="process__loader-bar" />
      </div>
    </div>
  ),
});

export default function ProcessScene(props: {
  active: number;
  mode: ProcessMode;
}) {
  return <Scene {...props} />;
}
