

https://github.com/user-attachments/assets/3547f95d-466b-4056-9806-1ed308226d12

# ♛ N-Queens AI Web Application

An interactive web-based implementation of the **N-Queens Problem** using **Backtracking Algorithm** and a **Goal-Based Agent** approach.
The application allows users to either solve the puzzle manually or watch the AI solve it step-by-step or instantly.

---

## 📌 Project Idea

The **N-Queens Problem** is a classic Artificial Intelligence problem.

The goal is to place **N queens** on an **N × N chessboard** such that:

- No two queens share the same row
- No two queens share the same column
- No two queens share the same diagonal

This project demonstrates how AI search techniques (Backtracking) can be used to solve constraint satisfaction problems.

---

## 🎯 Features

This application supports three modes:

### 1️⃣ Player Mode

Allows the user to place queens manually on the board:

- Prevents invalid placements
- Highlights conflicts
- Allows removing queens by clicking them
- Supports undo last move

---

### 2️⃣ AI Step-by-Step Mode

The AI solves the puzzle gradually:

- Places queens one by one
- Shows backtracking process
- Visualizes search behavior
- Adjustable animation speed

Useful for understanding how AI explores solutions.

---

### 3️⃣ AI Instant Solution Mode

The AI solves the puzzle immediately and displays the final solution.

---

## 🧠 AI Technique Used

The solution is implemented using:

### Backtracking Algorithm

Steps:

1. Place queen in a column
2. Check if placement is safe
3. Move to next row
4. If conflict occurs → backtrack
5. Repeat until solution found

This represents a **Goal-Based Agent** searching for a valid configuration.

---

## 🏗️ Project Structure

```
n-queens-ai/
│
├── index.html      # Main user interface
├── style.css       # Application styling
├── app.js          # Controller logic (modes & interaction)
├── solver.js       # Backtracking algorithm
├── agent.js        # Goal-based agent logic
├── board.js        # Chessboard rendering engine
└── README.md       # Project documentation
```

---

## ⚙️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Backtracking Algorithm
- Goal-Based Agent Concept

---

## ▶️ How to Run the Project

1. Download or clone the repository

```
git clone https://github.com/Ibrahimelshabrawy/N-Queen-AI.git
```

2. Open the project folder

3. Run:

```
index.html
```

in your browser

No installation required ✅

---

## 🖥️ User Interface Workflow

1. Enter value of **N**

2. Select mode:
   - Player Mode
   - AI Step-by-Step Mode
   - AI Instant Mode

3. Click **Start**

4. Watch or solve the puzzle

---

## 📊 Environment Type (AI Perspective)

According to AI environment classification:

- Fully Observable
- Deterministic
- Sequential
- Static
- Discrete

---
## 📊 Project Demo


https://github.com/user-attachments/assets/f77e9387-e78f-4ab2-ac0d-f30dfdd75adb


