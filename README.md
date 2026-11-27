# Personal Expense Tracker

A simple browser-based expense tracker built with HTML, CSS, and JavaScript.

## Features
- Add expenses with a name, amount, category, and date
- View total expenses
- View expenses for the current month
- See an expense history list

## Run the project
1. Open this folder in Visual Studio Code.
2. Open `index.html` in a browser (or use the VS Code Live Server extension).

## GitFlow practical
Run Git commands in the VS Code terminal while the current directory is this project folder.

```bash
git init
git branch -M main
git checkout -b develop
git checkout -b feature/expense-tracker
git add .
git commit -m "Add personal expense tracker"
git checkout develop
git merge feature/expense-tracker
git checkout main
git merge develop
```
