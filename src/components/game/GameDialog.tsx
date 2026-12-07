"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

import MaterialIcon from "@/components/common/MaterialIcon";
import styles from "./GameDialog.module.css";

type GameDialogProps = {
  open: boolean;
  title: string;
  description: string;
  icon: string;
  confirmLabel: string;
  cancelLabel?: string;
  danger?: boolean;
  wide?: boolean;
  children?: ReactNode;
  returnFocusTo: HTMLButtonElement | null;
  onClose: () => void;
  onConfirm: () => void;
};

export default function GameDialog({
  open,
  title,
  description,
  icon,
  confirmLabel,
  cancelLabel = "Cancel",
  danger = false,
  wide = false,
  children,
  returnFocusTo,
  onClose,
  onConfirm,
}: GameDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const backdropPointerDown = useRef(false);
  const id = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!open || !dialog) return;

    dialog.showModal();

    return () => {
      dialog.close();

      if (returnFocusTo?.isConnected) {
        returnFocusTo.focus({ preventScroll: true });
      }
    };
  }, [open, returnFocusTo]);

  return (
    <dialog
      ref={dialogRef}
      data-game-dialog
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      className={`${styles.dialog} m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto rounded-2xl border border-modal-border bg-modal-bg p-0 text-text-primary shadow-2xl ${
        wide ? "max-w-lg" : "max-w-md"
      }`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onPointerDown={(event) => {
        backdropPointerDown.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (
          backdropPointerDown.current &&
          event.target === event.currentTarget
        ) {
          onClose();
        }

        backdropPointerDown.current = false;
      }}
    >
      <div className="relative space-y-5 p-6 sm:p-7">
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className="absolute top-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-xl text-text-secondary hover:bg-bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover"
        >
          <MaterialIcon name="close" size={22} />
        </button>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
            danger
              ? "bg-error-bg text-error"
              : "bg-primary-light text-primary-hover"
          }`}
        >
          <MaterialIcon name={icon} size={28} />
        </div>

        <div>
          <h2 id={`${id}-title`} className="pr-6 text-xl font-bold sm:text-2xl">
            {title}
          </h2>

          <p
            id={`${id}-description`}
            className="mt-2 text-sm leading-relaxed text-text-secondary"
          >
            {description}
          </p>
        </div>

        {children}

        <div className="flex flex-wrap justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 rounded-xl px-4 py-2 text-sm font-semibold text-text-secondary hover:bg-bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover"
          >
            {cancelLabel}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className={`min-h-11 rounded-xl px-5 py-2 text-sm font-semibold text-text-inverse shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover ${
              danger
                ? "bg-error hover:bg-text-primary"
                : "bg-primary-hover hover:bg-text-primary"
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
