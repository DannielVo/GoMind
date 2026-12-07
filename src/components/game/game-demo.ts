export const columns = ["A", "B", "C", "D", "E", "F", "G", "H", "J"] as const;

export type BoardPoint = {
  column: number;
  row: number;
};

export type SampleStone = BoardPoint & {
  color: "black" | "white";
};

export type DialogKind = "restart" | "resign" | "leave" | "result";
export type ConfirmationKind = Exclude<DialogKind, "result">;

export type OpenConfirmation = (
  kind: ConfirmationKind,
  trigger: HTMLButtonElement,
) => void;

export function coordinate(point: BoardPoint) {
  return `${columns[point.column]}${9 - point.row}`;
}

export function samePoint(first: BoardPoint | null, second: BoardPoint | null) {
  return first?.column === second?.column && first?.row === second?.row;
}

export const sampleStones: readonly SampleStone[] = [
  { column: 3, row: 5, color: "black" },
  { column: 3, row: 3, color: "black" },
  { column: 5, row: 3, color: "black" },
  { column: 4, row: 5, color: "black" },
  { column: 2, row: 4, color: "black" },
  { column: 6, row: 4, color: "black" },
  { column: 2, row: 6, color: "black" },
  { column: 4, row: 4, color: "white" },
  { column: 6, row: 5, color: "white" },
  { column: 4, row: 3, color: "white" },
  { column: 3, row: 4, color: "white" },
  { column: 2, row: 3, color: "white" },
  { column: 6, row: 2, color: "white" },
  { column: 5, row: 5, color: "white" },
];

export const gameDemo = {
  mode: "Player vs AI",
  boardDescription: "9×9 Standard · Casual",
  turnLabel: "Your Turn",
  playerLabel: "You · Black",
  status: "Demo ready",
  captures: { black: 2, white: 1 },
  lastMove: { column: 5, row: 5 } satisfies BoardPoint,
  sampleMoveNumber: 13,
} as const;

export const resultSample = {
  black: { territory: 30, captures: 2, komi: 0 },
  white: { territory: 22, captures: 1, komi: 5.5 },
} as const;
