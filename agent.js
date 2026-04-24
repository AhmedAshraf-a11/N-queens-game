class GoalAgent {
  constructor(n) {
    this.n = n;

    this.board = new Array(n).fill(-1);

    this.steps = [];
  }

  stepSearch() {
    solveStep(this.board, 0, this.n, this.steps);

    return this.steps;
  }

  instantSearch() {
    solveInstant(this.board, 0, this.n);

    return this.board;
  }
}
