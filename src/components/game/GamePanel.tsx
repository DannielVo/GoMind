import MaterialIcon from "@/components/common/MaterialIcon";

import GameActions from "./GameActions";
import {
  coordinate,
  gameDemo,
  type BoardPoint,
  type OpenConfirmation,
} from "./game-demo";

type GamePanelProps = {
  inspectedPoint: BoardPoint | null;
  onOpenConfirmation: OpenConfirmation;
  onPass: () => void;
};

const labelClass =
  "mb-1.5 text-[11px] font-bold tracking-wider text-text-secondary uppercase";

export default function GamePanel({
  inspectedPoint,
  onOpenConfirmation,
  onPass,
}: GamePanelProps) {
  const captures = [
    { name: "You", color: "black", count: gameDemo.captures.black },
    { name: "GoMind AI", color: "white", count: gameDemo.captures.white },
  ] as const;

  return (
    <aside
      aria-label="Demo game information"
      className="flex min-w-0 flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6 xl:min-h-[660px] xl:justify-between"
    >
      <section aria-labelledby="play-mode-heading">
        <h2 id="play-mode-heading" className={labelClass}>
          Play Mode
        </h2>

        <div className="flex items-center gap-3 rounded-xl border border-border bg-bg-secondary p-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary-hover">
            <MaterialIcon name="smart_toy" size={19} />
          </div>

          <div>
            <p className="text-sm font-bold">{gameDemo.mode}</p>
            <p className="text-xs text-text-secondary">
              {gameDemo.boardDescription}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="turn-status-heading">
        <h2 id="turn-status-heading" className={labelClass}>
          Turn & Status · Sample
        </h2>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/30 bg-primary-light p-3">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-8 w-8 rounded-full bg-linear-to-br from-[#3d3f43] via-stone-black to-[#0a0b0c] shadow-md ring-2 ring-surface"
            />

            <div>
              <p className="font-bold">{gameDemo.turnLabel}</p>
              <p className="text-xs text-text-secondary">
                {gameDemo.playerLabel}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-success">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-success"
            />
            {gameDemo.status}
          </span>
        </div>
      </section>

      <section aria-labelledby="captures-heading">
        <h2 id="captures-heading" className={labelClass}>
          Captures · Sample
        </h2>

        <dl className="space-y-1.5">
          {captures.map((player) => (
            <div
              key={player.name}
              className="flex items-center justify-between rounded-xl border border-border bg-bg-secondary px-3 py-2"
            >
              <dt className="flex items-center gap-2.5 text-xs font-medium">
                <span
                  aria-hidden="true"
                  className={`h-4 w-4 rounded-full shadow-xs ${
                    player.color === "black"
                      ? "bg-stone-black"
                      : "border border-border bg-stone-white"
                  }`}
                />
                {player.name}
              </dt>

              <dd className="text-sm font-bold">×{player.count}</dd>
            </div>
          ))}
        </dl>
      </section>

      <dl className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-border bg-bg-secondary p-2.5">
          <dt className="text-[10px] font-bold tracking-wider text-text-secondary uppercase">
            Hover / Focus
          </dt>

          <dd className="mt-1 flex items-center gap-1.5 text-base font-bold">
            <MaterialIcon name="near_me" size={16} className="text-success" />
            {inspectedPoint ? coordinate(inspectedPoint) : "—"}
          </dd>
        </div>

        <div className="rounded-xl border border-border bg-bg-secondary p-2.5">
          <dt className="text-[10px] font-bold tracking-wider text-text-secondary uppercase">
            Last Move
          </dt>

          <dd className="mt-1 flex flex-wrap items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-last-move"
            />
            <strong>{coordinate(gameDemo.lastMove)}</strong>
            <span className="text-[10px] text-text-secondary">
              Sample #{gameDemo.sampleMoveNumber}
            </span>
          </dd>
        </div>
      </dl>

      <GameActions onOpenConfirmation={onOpenConfirmation} onPass={onPass} />
    </aside>
  );
}
