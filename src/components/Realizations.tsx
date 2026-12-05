"use client";

import Link from "next/link";
import { useRef } from "react";
import { data } from "@/data/site";
import ProjectCard from "./ProjectCard";
import { Arrow, Chevron } from "./icons";

export default function Realizations() {
  const trackRef = useRef<HTMLDivElement>(null);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.min(track.clientWidth * 0.7, 640);
    track.scrollBy({ left: amount * direction, behavior: "smooth" });
  };

  return (
    <div className="realizations-pin">
      <section className="realizations" id="realizacje">
        <div className="realizations__head">
          <div>
            <p className="eyebrow">realizacje</p>
            <h2 className="realizations__title">
              Niemożliwe okna naszych klientów
            </h2>
          </div>
          <div className="realizations__tools">
            <Link href="/realizacje" className="realizations__all">
              wszystkie realizacje
              <Arrow />
            </Link>
            <div className="realizations__arrows">
              <button
                type="button"
                aria-label="Poprzednie realizacje"
                onClick={() => move(-1)}
              >
                <Chevron direction="left" />
              </button>
              <button
                type="button"
                aria-label="Następne realizacje"
                onClick={() => move(1)}
              >
                <Chevron />
              </button>
            </div>
          </div>
        </div>

        <div className="realizations__progress" aria-hidden="true">
          <span />
        </div>

        <div className="realizations__track" ref={trackRef}>
          {data.projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
