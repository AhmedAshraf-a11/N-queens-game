let boardState = [];

function createBoard(n) {
  let board = document.getElementById("board");

  board.innerHTML = "";

  board.style.gridTemplateColumns = `repeat(${n},60px)`;

  boardState = new Array(n).fill(-1);

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      let cell = document.createElement("div");

      cell.className = "cell " + ((r + c) % 2 ? "black" : "white");

      cell.dataset.row = r;

      cell.dataset.col = c;

      cell.onclick = playerMove;

      board.appendChild(cell);
    }
  }
}

function drawQueens(board) {
  let cells = document.querySelectorAll(".cell");

  cells.forEach((cell) => (cell.innerHTML = ""));

  board.forEach((col, row) => {
    if (col !== -1) {
      cells[row * board.length + col].innerHTML = "♛";
    }
  });
}
