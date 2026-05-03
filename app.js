let mode;
let n;
let agent;
let speed;

function startGame() {
  n = parseInt(document.getElementById("nInput").value);
  mode = document.getElementById("mode").value;

  if (!n || n < 4) {
    alert("Enter N ≥ 4");
    return;
  }

  createBoard(n);

  if (mode === "player") {
    document.getElementById("status").innerText = "Player Mode: place queens";
    return;
  }

  agent = new GoalAgent(n);

  if (mode === "ai-instant") {
    const startTime = performance.now();
    let solution = agent.instantSearch();
    const endTime = performance.now();
    
    drawQueens(solution);
    document.getElementById("status").innerText = `AI solved instantly in ${(endTime - startTime).toFixed(4)}ms`;
  }
}

function playerMove(e) {
  if (mode !== "player") return;

  let row = parseInt(e.target.dataset.row);
  let col = parseInt(e.target.dataset.col);

  if (boardState[row] === col) {
    boardState[row] = -1;
    drawQueens(boardState);
    document.getElementById("status").innerText = "Queen removed";
    return;
  }

  if (boardState[row] !== -1) return;

  if (checkSafe(row, col)) {
    boardState[row] = col;
    drawQueens(boardState);
    if (boardState.every((x) => x !== -1)) {
      document.getElementById("status").innerText = "Solved! ✅";
    }
  } else {
    e.target.classList.add("conflict");
    setTimeout(() => e.target.classList.remove("conflict"), 400);
  }
}

function checkSafe(row, col) {
  for (let i = 0; i < n; i++) {
    if (boardState[i] === col) return false;
    if (
      boardState[i] !== -1 &&
      Math.abs(i - row) === Math.abs(boardState[i] - col)
    )
      return false;
  }
  return true;
}

function undoMove() {
  if (mode !== "player") return;
  for (let i = n - 1; i >= 0; i--) {
    if (boardState[i] !== -1) {
      boardState[i] = -1;
      drawQueens(boardState);
      document.getElementById("status").innerText = "Last move removed";
      return;
    }
  }
}

function resetGame() {
  document.getElementById("board").innerHTML = "";
  document.getElementById("status").innerText = "";
}
