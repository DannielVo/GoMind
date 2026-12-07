"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import MaterialIcon from "@/components/common/MaterialIcon";

import GameBoard from "./GameBoard";
import GameDialog from "./GameDialog";
import GamePanel from "./GamePanel";
import GameResultDialog from "./GameResultDialog";

import {
  coordinate,
  sampleStones,
  samePoint,
  type BoardPoint,
  type ConfirmationKind,
  type DialogKind,
} from "./game-demo";

const confirmations = {
  restart: {
    title: "Restart Demo?",
    description:
      "Reset hover, keyboard selection and temporary messages. The same sample board will remain; no game session is restarted.",
    icon: "restart_alt",
    confirmLabel: "Reset Demo",
    cancelLabel: "Cancel",
    danger: false,
  },
  resign: {
    title: "Preview Resignation?",
    description:
      "Demonstrate a resignation confirmation. In a real match, Black resigning would award White the win. This demo does not end a game.",
    icon: "flag",
    confirmLabel: "Confirm Demo",
    cancelLabel: "Keep Exploring",
    danger: true,
  },
  leave: {
    title: "Leave Board Demo?",
    description:
      "Return to Game Setup. This page has no saved match or persistent session; temporary demo feedback will be cleared.",
    icon: "arrow_back",
    confirmLabel: "Back to Setup",
    cancelLabel: "Stay Here",
    danger: false,
  },
} as const;

export default function GameScreen() {
  const router = useRouter();

  const [inspectedPoint, setInspectedPoint] = useState<BoardPoint | null>(null);
  const [dialog, setDialog] = useState<DialogKind | null>(null);
  const [notice, setNotice] = useState("");
  const [boardKey, setBoardKey] = useState(0);

  const [dialogTrigger, setDialogTrigger] = useState<HTMLButtonElement | null>(
    null,
  );
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function notify(message: string) {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }

    setNotice(message);

    timerRef.current = setTimeout(() => {
      setNotice("");
      timerRef.current = null;
    }, 2800);
  }

  function inspect(point: BoardPoint | null) {
    setInspectedPoint((current) =>
      samePoint(current, point) ? current : point,
    );
  }

  function activatePoint(point: BoardPoint) {
    const occupied = sampleStones.some((stone) => samePoint(stone, point));

    notify(
      occupied
        ? "Intersection occupied · Choose an empty point"
        : `${coordinate(point)} · Demo inspection only; no stone was placed.`,
    );
  }

  function openDialog(kind: DialogKind, trigger: HTMLButtonElement) {
    setDialogTrigger(trigger);
    setDialog(kind);
  }

  function closeDialog() {
    setDialog(null);
  }

  function resetDemo() {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    setInspectedPoint(null);
    setNotice("");
    setBoardKey((current) => current + 1);
    setDialog(null);
  }

  function confirmAction(kind: ConfirmationKind) {
    if (kind === "restart") {
      resetDemo();
      return;
    }

    if (kind === "resign") {
      closeDialog();
      notify(
        "Resignation demo: Black would concede to White. No real match was ended.",
      );
      return;
    }

    closeDialog();
    router.push("/setup");
  }

  const confirmationKind: ConfirmationKind | null =
    dialog && dialog !== "result" ? dialog : null;

  const confirmation = confirmationKind
    ? confirmations[confirmationKind]
    : null;

  return (
    <main className="w-full bg-bg-primary">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col items-center lg:col-span-8">
            <div className="relative w-full max-w-[660px]">
              <GameBoard
                key={boardKey}
                inspectedPoint={inspectedPoint}
                onInspect={inspect}
                onActivate={activatePoint}
              />

              <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className={
                  notice
                    ? "pointer-events-none absolute top-4 right-3 left-3 z-10 mx-auto max-w-md rounded-xl bg-text-primary px-4 py-3 text-center text-xs leading-relaxed text-text-inverse shadow-lg"
                    : "sr-only"
                }
              >
                {notice}
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-4">
            <GamePanel
              inspectedPoint={inspectedPoint}
              onOpenConfirmation={openDialog}
              onPass={() =>
                notify(
                  "Pass preview only · Turn, sample stones and captures are unchanged.",
                )
              }
            />
          </div>
        </div>
      </div>

      <GameDialog
        open={confirmation !== null}
        title={confirmation?.title ?? ""}
        description={confirmation?.description ?? ""}
        icon={confirmation?.icon ?? "info"}
        confirmLabel={confirmation?.confirmLabel ?? "Confirm"}
        cancelLabel={confirmation?.cancelLabel ?? "Cancel"}
        danger={confirmation?.danger ?? false}
        returnFocusTo={dialogTrigger}
        onClose={closeDialog}
        onConfirm={() => {
          if (confirmationKind) {
            confirmAction(confirmationKind);
          }
        }}
      />

      <GameResultDialog
        open={dialog === "result"}
        returnFocusTo={dialogTrigger}
        onClose={closeDialog}
        onPlayAgain={resetDemo}
      />
    </main>
  );
}
