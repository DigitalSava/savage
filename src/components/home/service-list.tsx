"use client";

import Link from "next/link";
import { useState } from "react";

import { services } from "@/config/site";
import { layoutStyles, textStyles } from "@/constants/styles";
import { projects } from "@/data/projects";
import { getProjectsByService } from "@/utils/projects";

export function ServiceList() {
  const [activeService, setActiveService] = useState<string | null>(null);

  function handleToggle(title: string) {
    setActiveService((current) => (current === title ? null : title));
  }

  return (
    <section
      className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} ${layoutStyles.sectionGap}`}
    >
      <div className="mb-12">
        <p className={textStyles.eyebrow}>Servicios</p>
        <h2 className="mt-5 max-w-lg font-serif text-4xl leading-tight text-zinc-50 sm:text-5xl">
          Estrategia, identidad y experiencia para marcas.
        </h2>
      </div>

      <div className="border-t border-white/10">
        {services.map((service) => {
          const isOpen = activeService === service.title;
          const relatedProjects = getProjectsByService(
            projects,
            service.title,
          );

          return (
            <ServiceItem
              area={service.area}
              isOpen={isOpen}
              key={service.title}
              onToggle={() => handleToggle(service.title)}
              relatedProjects={relatedProjects}
              title={service.title}
            />
          );
        })}
      </div>
    </section>
  );
}

function ServiceItem({
  area,
  isOpen,
  onToggle,
  relatedProjects,
  title,
}: Readonly<{
  area: string;
  isOpen: boolean;
  onToggle: () => void;
  relatedProjects: Array<{ title: string; category: string; href: string }>;
  title: string;
}>) {
  return (
    <div className="border-b border-white/10">
      <button
        aria-expanded={isOpen}
        className="group flex w-full items-center justify-between gap-4 py-6 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-zinc-50 focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:py-8"
        onClick={onToggle}
        type="button"
      >
        <div className="flex flex-1 items-baseline gap-4 sm:gap-8">
          <span className="text-xs uppercase tracking-[0.22em] text-zinc-600">
            {area}
          </span>
          <h3 className="text-xl font-medium text-zinc-50 transition-colors group-hover:text-zinc-300 sm:text-2xl">
            {title}
          </h3>
        </div>
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center text-zinc-500 transition-transform"
          style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path
              d="M12 4.5v15m7.5-7.5h-15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {isOpen && relatedProjects.length > 0 ? (
        <div className="pb-6 pl-4 sm:pb-8 sm:pl-12">
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-zinc-600">
            Proyectos relacionados
          </p>
          <ul className="space-y-3">
            {relatedProjects.map((project) => (
              <li key={project.href}>
                <Link
                  className="group/link inline-flex items-center gap-3 text-sm text-zinc-400 outline-none transition-colors hover:text-zinc-50 focus-visible:ring-2 focus-visible:ring-zinc-50 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                  href={project.href}
                >
                  <span className="h-px w-4 bg-zinc-600 transition-all group-hover/link:w-6 group-hover/link:bg-zinc-50" />
                  <span className="font-medium text-zinc-200">
                    {project.title}
                  </span>
                  <span className="text-zinc-600">— {project.category}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {isOpen && relatedProjects.length === 0 ? (
        <p className="pb-6 pl-4 text-sm text-zinc-600 sm:pb-8 sm:pl-12">
          Próximamente.
        </p>
      ) : null}
    </div>
  );
}
