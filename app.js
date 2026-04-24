let mode;

let n;

let agent;

let steps;

let speed;

let stepIndex = 0;

function startGame() {
  n = parseInt(document.getElementById("nInput").value);

  mode = document.getElementById("mode").value;

  speed = document.getElementById("speed").value;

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

  if (mode === "ai-step") {
    steps = agent.stepSearch();

    stepIndex = 0;

    animate();
  }

  if (mode === "ai-instant") {
    let solution = agent.instantSearch();

    drawQueens(solution);

    document.getElementById("status").innerText = "AI solved instantly";
  }
}

function animate() {
  if (stepIndex >= steps.length) {
    document.getElementById("status").innerText = "AI solved step-by-step";

    return;
  }

  drawQueens(steps[stepIndex]);

  stepIndex++;

  setTimeout(animate, speed);
}

function playerMove(e) {
  if (mode !== "player") return;

  let row = parseInt(e.target.dataset.row);

  let col = parseInt(e.target.dataset.col);

  // لو فيه ملكة بالفعل → احذفها

  if (boardState[row] === col) {
    boardState[row] = -1;

    drawQueens(boardState);

    document.getElementById("status").innerText = "Queen removed";

    return;
  }

  // لو فيه ملكة في نفس الصف قبل كده → امنع

  if (boardState[row] !== -1) return;

  // تحقق من الأمان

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
