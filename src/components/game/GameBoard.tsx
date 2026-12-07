"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

import {
  columns,
  coordinate,
  gameDemo,
  sampleStones,
  samePoint,
  type BoardPoint,
} from "./game-demo";

type GameBoardProps = {
  inspectedPoint: BoardPoint | null;
  onInspect: (point: BoardPoint | null) => void;
  onActivate: (point: BoardPoint) => void;
};

const indices = Array.from({ length: 9 }, (_, index) => index);

const stars = [
  [2, 2],
  [6, 2],
  [4, 4],
  [2, 6],
  [6, 6],
] as const;

export default function GameBoard({
  inspectedPoint,
  onInspect,
  onActivate,
}: GameBoardProps) {
  const id = useId();
  const [activeIndex, setActiveIndex] = useState(40);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const pointerType = useRef("");

  const occupied = inspectedPoint
    ? sampleStones.some((stone) => samePoint(stone, inspectedPoint))
    : false;

  function moveFocus(
    event: KeyboardEvent<HTMLButtonElement>,
    point: BoardPoint,
  ) {
    let column = point.column;
    let row = point.row;

    switch (event.key) {
      case "ArrowLeft":
        column = Math.max(0, column - 1);
        break;
      case "ArrowRight":
        column = Math.min(8, column + 1);
        break;
      case "ArrowUp":
        row = Math.max(0, row - 1);
        break;
      case "ArrowDown":
        row = Math.min(8, row + 1);
        break;
      case "Home":
        column = 0;
        break;
      case "End":
        column = 8;
        break;
      default:
        return;
    }

    event.preventDefault();

    const next = row * 9 + column;
    setActiveIndex(next);
    buttons.current[next]?.focus();
  }

  const ghostX = inspectedPoint ? inspectedPoint.column * 100 : 0;
  const ghostY = inspectedPoint ? inspectedPoint.row * 100 : 0;

  const ghostLabelX = ghostX > 650 ? ghostX - 92 : ghostX + 28;
  const ghostLabelY = ghostY < 100 ? ghostY + 48 : ghostY - 70;

  return (
    <figure className="w-full max-w-[660px]">
      <div
        className="relative aspect-square w-full rounded-2xl bg-board shadow-xl"
        onPointerLeave={() => onInspect(null)}
      >
        <svg
          viewBox="-100 -100 1000 1000"
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none block h-full w-full select-none rounded-2xl"
        >
          <defs>
            <pattern
              id={`${id}-grain`}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="2"
                cy="2"
                r="1"
                fill="var(--color-board-line)"
                opacity="0.15"
              />
            </pattern>

            <radialGradient id={`${id}-black`} cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#3d3f43" />
              <stop offset="70%" stopColor="var(--color-stone-black)" />
              <stop offset="100%" stopColor="#0a0b0c" />
            </radialGradient>

            <radialGradient id={`${id}-white`} cx="30%" cy="25%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#edede7" />
              <stop offset="100%" stopColor="#d1d0ca" />
            </radialGradient>

            <filter
              id={`${id}-shadow`}
              x="-30%"
              y="-30%"
              width="170%"
              height="180%"
              colorInterpolationFilters="sRGB"
            >
              <feDropShadow
                dx="2"
                dy="5"
                stdDeviation="4"
                floodColor="var(--color-text-primary)"
                floodOpacity="0.38"
              />
            </filter>

            <filter
              id={`${id}-glow`}
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
              colorInterpolationFilters="sRGB"
            >
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation="3"
                floodColor="var(--color-last-move)"
                floodOpacity="0.8"
              />
            </filter>
          </defs>

          <rect
            x="-100"
            y="-100"
            width="1000"
            height="1000"
            fill={`url(#${id}-grain)`}
          />

          <g
            fill="var(--color-board-line)"
            fontSize="20"
            fontWeight="700"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {indices.map((index) => (
              <g key={index}>
                <text x={index * 100} y="-58">
                  {columns[index]}
                </text>
                <text x={index * 100} y="858">
                  {columns[index]}
                </text>
                <text x="-58" y={index * 100}>
                  {9 - index}
                </text>
                <text x="858" y={index * 100}>
                  {9 - index}
                </text>
              </g>
            ))}
          </g>

          <g stroke="var(--color-board-line)" strokeLinecap="round">
            {indices.map((index) => (
              <g key={index} strokeWidth={index === 0 || index === 8 ? 3 : 2.5}>
                <line x1="0" y1={index * 100} x2="800" y2={index * 100} />
                <line x1={index * 100} y1="0" x2={index * 100} y2="800" />
              </g>
            ))}
          </g>

          <g fill="var(--color-board-line)">
            {stars.map(([column, row]) => (
              <circle
                key={`${column}-${row}`}
                cx={column * 100}
                cy={row * 100}
                r={column === 4 && row === 4 ? 6 : 5.5}
              />
            ))}
          </g>

          {sampleStones.map((stone) => (
            <circle
              key={`${stone.column}-${stone.row}`}
              cx={stone.column * 100}
              cy={stone.row * 100}
              r="41"
              fill={`url(#${id}-${stone.color})`}
              filter={`url(#${id}-shadow)`}
            />
          ))}

          <g>
            <circle
              cx={gameDemo.lastMove.column * 100}
              cy={gameDemo.lastMove.row * 100}
              r="16"
              fill="none"
              stroke="var(--color-last-move)"
              strokeWidth="4.5"
              filter={`url(#${id}-glow)`}
            />
            <circle
              cx={gameDemo.lastMove.column * 100}
              cy={gameDemo.lastMove.row * 100}
              r="3.5"
              fill="var(--color-last-move)"
            />
          </g>

          {inspectedPoint && (
            <g>
              {!occupied && (
                <>
                  <circle
                    cx={ghostX}
                    cy={ghostY}
                    r="39"
                    fill="var(--color-stone-black)"
                    fillOpacity="0.32"
                    stroke="var(--color-stone-black)"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                  <path
                    d={`M ${ghostX - 18} ${ghostY} h 36 M ${ghostX} ${ghostY - 18} v 36`}
                    stroke="var(--color-stone-white)"
                    strokeWidth="2"
                  />
                </>
              )}

              <rect
                x={ghostLabelX}
                y={ghostLabelY}
                width="64"
                height="32"
                rx="6"
                fill="var(--color-text-primary)"
                fillOpacity="0.9"
              />

              <text
                x={ghostLabelX + 32}
                y={ghostLabelY + 21}
                fill="var(--color-text-inverse)"
                fontSize="20"
                fontWeight="700"
                textAnchor="middle"
              >
                {coordinate(inspectedPoint)}
              </text>
            </g>
          )}
        </svg>

        <div
          role="grid"
          aria-label="9 by 9 Go board demo"
          aria-describedby={`${id}-instructions`}
          className="absolute inset-[5%] grid grid-rows-9"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              onInspect(null);
            }
          }}
        >
          {indices.map((row) => (
            <div key={row} role="row" className="grid grid-cols-9">
              {indices.map((column) => {
                const point = { column, row };
                const index = row * 9 + column;
                const stone = sampleStones.find((item) =>
                  samePoint(item, point),
                );

                return (
                  <div key={column} role="gridcell" className="min-h-0 min-w-0">
                    <button
                      ref={(element) => {
                        buttons.current[index] = element;
                      }}
                      type="button"
                      tabIndex={activeIndex === index ? 0 : -1}
                      aria-label={`${coordinate(point)}: ${
                        stone ? `${stone.color} sample stone` : "empty point"
                      }. Demo inspection only.`}
                      className="block h-full w-full cursor-crosshair rounded-full bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary-hover"
                      onKeyDown={(event) => moveFocus(event, point)}
                      onFocus={() => {
                        setActiveIndex(index);
                        onInspect(point);
                      }}
                      onPointerEnter={(event) => {
                        if (event.pointerType !== "touch") {
                          onInspect(point);
                        }
                      }}
                      onPointerMove={(event) => {
                        if (event.pointerType !== "touch") {
                          onInspect(point);
                        }
                      }}
                      onPointerDown={(event) => {
                        pointerType.current = event.pointerType;
                        if (event.pointerType === "touch") {
                          onInspect(null);
                        }
                      }}
                      onPointerUp={(event) => {
                        if (event.pointerType === "touch") {
                          onInspect(null);
                        }
                      }}
                      onPointerCancel={() => onInspect(null)}
                      onClick={(event) => {
                        onActivate(point);

                        if (
                          pointerType.current === "touch" &&
                          event.detail > 0
                        ) {
                          onInspect(null);
                        }
                      }}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
