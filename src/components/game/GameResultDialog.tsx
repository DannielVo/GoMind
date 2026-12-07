import Link from "next/link";

import MaterialIcon from "@/components/common/MaterialIcon";
import GameDialog from "./GameDialog";
import { resultSample } from "./game-demo";

type GameResultDialogProps = {
  open: boolean;
  returnFocusTo: HTMLButtonElement | null;
  onClose: () => void;
  onPlayAgain: () => void;
};

export default function GameResultDialog({
  open,
  returnFocusTo,
  onClose,
  onPlayAgain,
}: GameResultDialogProps) {
  const black =
    resultSample.black.territory +
    resultSample.black.captures +
    resultSample.black.komi;

  const white =
    resultSample.white.territory +
    resultSample.white.captures +
    resultSample.white.komi;

  const difference = black - white;
  const margin = Math.abs(difference).toFixed(1);

  const outcome =
    difference === 0
      ? "Sample result: Draw"
      : `Sample result: ${difference > 0 ? "Black" : "White"} +${margin}`;

  const notation =
    difference === 0 ? "Jigo" : `${difference > 0 ? "B" : "W"}+${margin}`;

  const rows = [
    {
      label: "Territory points",
      black: resultSample.black.territory,
      white: resultSample.white.territory,
    },
    {
      label: "Captures",
      black: resultSample.black.captures,
      white: resultSample.white.captures,
    },
    {
      label: "Komi",
      black: resultSample.black.komi,
      white: resultSample.white.komi,
    },
  ];

  return (
    <GameDialog
      open={open}
      title="Sample Result Preview"
      description="Illustrative Japanese-style territory scoring. No board evaluation or match completion has occurred."
      icon="emoji_events"
      confirmLabel="Play Again · Reset Demo"
      cancelLabel="Close"
      wide
      returnFocusTo={returnFocusTo}
      onClose={onClose}
      onConfirm={onPlayAgain}
    >
      <div className="rounded-xl border border-border bg-bg-secondary p-3 sm:p-4">
        <table className="w-full table-fixed text-left text-xs sm:text-sm">
          <caption className="sr-only">
            Sample scoring comparison, independent of the displayed board.
          </caption>

          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="w-1/2 pb-3 font-semibold">
                Scoring Category
              </th>
              <th scope="col" className="pb-3 text-right font-semibold">
                Black
              </th>
              <th scope="col" className="pb-3 text-right font-semibold">
                White
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className="py-2 pr-2 font-normal text-text-secondary"
                >
                  {row.label}
                </th>
                <td className="py-2 text-right font-semibold">
                  {row.black.toFixed(1)}
                </td>
                <td className="py-2 text-right font-semibold">
                  {row.white.toFixed(1)}
                </td>
              </tr>
            ))}
          </tbody>

          <tfoot>
            <tr className="border-t border-border">
              <th scope="row" className="pt-3 font-bold">
                Total Points
              </th>
              <td className="pt-3 text-right font-bold">{black.toFixed(1)}</td>
              <td className="pt-3 text-right font-bold">{white.toFixed(1)}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-border bg-primary-light p-3.5">
        <MaterialIcon
          name="verified"
          size={24}
          className="text-primary-hover"
        />
        <div>
          <p className="text-xs text-text-secondary">Illustrative margin</p>
          <p className="text-sm font-bold">
            {outcome} ({notation})
          </p>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-text-secondary">
        This example uses 5.5 komi from the Game Board reference. The Setup
        reference uses 6.5. Neither value configures a backend ruleset here.
      </p>

      <Link
        href="/"
        className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-primary-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover"
      >
        Back to Home
      </Link>
    </GameDialog>
  );
}
