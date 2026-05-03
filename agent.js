class GoalAgent {
  constructor(n) {
    this.n = n;
    this.board = new Array(n).fill(-1);
  }

  instantSearch() {
    // Initialize domains: all columns are initially true (available) for all rows
    let domains = Array.from({ length: this.n }, () => new Array(this.n).fill(true));
    
    solveForwardChecking(0, this.n, this.board, domains);
    return this.board;
  }
}
