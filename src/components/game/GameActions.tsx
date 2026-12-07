import MaterialIcon from "@/components/common/MaterialIcon";

import type { OpenConfirmation } from "./game-demo";

type GameActionsProps = {
  onOpenConfirmation: OpenConfirmation;
  onPass: () => void;
};

const actionClass =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover";

export default function GameActions({
  onOpenConfirmation,
  onPass,
}: GameActionsProps) {
  return (
    <>
      <section aria-labelledby="game-actions-heading">
        <h3
          id="game-actions-heading"
          className="mb-2 text-[11px] font-bold tracking-wider text-text-secondary uppercase"
        >
          Game Actions
        </h3>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled
            aria-describedby="game-history-note"
            className={`${actionClass} cursor-not-allowed bg-bg-secondary text-text-secondary`}
          >
            <MaterialIcon name="undo" size={17} />
            Undo
          </button>

          <button
            type="button"
            disabled
            aria-describedby="game-history-note"
            className={`${actionClass} cursor-not-allowed bg-bg-secondary text-text-secondary`}
          >
            <MaterialIcon name="redo" size={17} />
            Redo
          </button>

          <button
            type="button"
            onClick={onPass}
            className={`${actionClass} bg-primary-light hover:bg-bg-secondary`}
          >
            <MaterialIcon name="fast_forward" size={17} />
            Pass Turn
          </button>

          <button
            type="button"
            onClick={(event) =>
              onOpenConfirmation("resign", event.currentTarget)
            }
            className={`${actionClass} border-error-border bg-error-bg text-error hover:bg-bg-secondary`}
          >
            <MaterialIcon name="flag" size={17} />
            Resign
          </button>
        </div>

        <p
          id="game-history-note"
          className="mt-2 text-xs leading-relaxed text-text-secondary"
        >
          Undo/Redo are unavailable: this demo has no move history.
        </p>
      </section>

      <div className="grid grid-cols-2 gap-2 border-t border-border pt-3">
        <button
          type="button"
          onClick={(event) =>
            onOpenConfirmation("restart", event.currentTarget)
          }
          className={`${actionClass} bg-bg-secondary text-text-secondary hover:bg-primary-light`}
        >
          <MaterialIcon name="restart_alt" size={17} />
          Restart
        </button>

        <button
          type="button"
          onClick={(event) => onOpenConfirmation("leave", event.currentTarget)}
          className={`${actionClass} bg-bg-secondary text-text-secondary hover:bg-primary-light`}
        >
          <MaterialIcon name="arrow_back" size={17} />
          Setup
        </button>
      </div>
    </>
  );
}
