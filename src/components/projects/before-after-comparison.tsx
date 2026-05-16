"use client";

import { useId, useRef, useState } from "react";
import type { PointerEvent } from "react";

import type { BeforeAfterComparisonProps } from "@/types/comparison";

const initialPosition = 50;
const maxPosition = 100;
const minPosition = 0;
const sliderStep = 1;
const svgHeight = 625;
const svgWidth = 1000;

function clampPosition(value: number): number {
  return Math.min(maxPosition, Math.max(minPosition, value));
}

export function BeforeAfterComparison({
  comparison,
}: Readonly<BeforeAfterComparisonProps>) {
  const clipId = useId();
  const safeClipId = `comparison-${clipId.replace(/:/g, "")}`;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(initialPosition);
  const dividerPosition = (position / maxPosition) * svgWidth;

  function updateFromClientX(clientX: number) {
    const wrapper = wrapperRef.current;

    if (!wrapper) {
      return;
    }

    const bounds = wrapper.getBoundingClientRect();
    const nextPosition = ((clientX - bounds.left) / bounds.width) * maxPosition;
    setPosition(clampPosition(nextPosition));
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.buttons !== 1) {
      return;
    }

    updateFromClientX(event.clientX);
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <article className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-serif text-3xl text-zinc-50">{comparison.title}</h3>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            {comparison.context}
          </p>
        </div>
        <p className="text-sm text-zinc-500">{Math.round(position)}%</p>
      </div>
      <div
        className="relative cursor-ew-resize touch-pan-y select-none overflow-hidden border border-white/10 bg-zinc-900"
        data-cursor-target="true"
        onPointerCancel={handlePointerUp}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        ref={wrapperRef}
      >
        <svg
          aria-label={`${comparison.beforeAlt}. ${comparison.afterAlt}.`}
          className="block aspect-[16/10] w-full"
          role="img"
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        >
          <defs>
            <clipPath id={safeClipId}>
              <rect height={svgHeight} width={dividerPosition} x="0" y="0" />
            </clipPath>
          </defs>
          <image
            height={svgHeight}
            href={comparison.before}
            preserveAspectRatio="xMidYMid slice"
            width={svgWidth}
          />
          <image
            clipPath={`url(#${safeClipId})`}
            height={svgHeight}
            href={comparison.after}
            preserveAspectRatio="xMidYMid slice"
            width={svgWidth}
          />
          <line
            stroke="#F4F4F5"
            strokeWidth="4"
            x1={dividerPosition}
            x2={dividerPosition}
            y1="0"
            y2={svgHeight}
          />
          <circle cx={dividerPosition} cy={svgHeight / 2} fill="#F4F4F5" r="30" />
          <text
            fill="#09090B"
            fontSize="24"
            fontWeight="700"
            textAnchor="middle"
            x={dividerPosition}
            y={svgHeight / 2 + 8}
          >
            ↔
          </text>
          <text fill="#F4F4F5" fontSize="28" fontWeight="600" x="36" y="56">
            Después
          </text>
          <text fill="#F4F4F5" fontSize="28" fontWeight="600" textAnchor="end" x="964" y="56">
            Antes
          </text>
        </svg>
      </div>
      <label className="block text-sm text-zinc-500">
        Comparar resultado
        <input
          aria-label={`Comparar ${comparison.title}`}
          aria-valuetext={`${Math.round(position)}% de resultado visible`}
          className="mt-3 block w-full accent-zinc-50"
          max={maxPosition}
          min={minPosition}
          onChange={(event) => setPosition(clampPosition(Number(event.target.value)))}
          step={sliderStep}
          type="range"
          value={position}
        />
      </label>
    </article>
  );
}
