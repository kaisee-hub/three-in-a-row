"use strict";
let cells = Array(9).fill(""),
  turn = "X",
  finished = false;
const scores = { X: 0, O: 0 };
const wins = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function render() {
  const board = document.querySelector("#board");
  board.replaceChildren();
  cells.forEach((value, i) => {
    const b = document.createElement("button");
    b.textContent = value || " ";
    b.setAttribute(
      "aria-label",
      "Square " + (i + 1) + ": " + (value || "empty"),
    );
    b.disabled = finished || !!value;
    b.addEventListener("click", () => play(i));
    board.append(b);
  });
  document.querySelector("#score").textContent =
    "Rounds won — X: " + scores.X + " · O: " + scores.O;
}
function play(i) {
  if (finished || cells[i]) return;
  cells[i] = turn;
  const won = wins.some((line) => line.every((n) => cells[n] === turn));
  if (won) {
    finished = true;
    scores[turn]++;
    document.querySelector("#status").textContent = turn + " wins.";
  } else if (cells.every(Boolean)) {
    finished = true;
    document.querySelector("#status").textContent = "A draw.";
  } else {
    turn = turn === "X" ? "O" : "X";
    document.querySelector("#status").textContent = turn + " to play";
  }
  render();
}
document.querySelector("#reset").addEventListener("click", () => {
  cells = Array(9).fill("");
  turn = "X";
  finished = false;
  document.querySelector("#status").textContent = "X to play";
  render();
});
render();
