const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = __dirname;

const folders = ["html", "static"];

const files = {
  "html/index.html": `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Todo App</title>
  <link rel="stylesheet" href="../static/style.css">
</head>
<body>
  <h1>Todo List</h1>
  <script src="../static/script.js"></script>
</body>
</html>
`,
  "static/script.js": `document.addEventListener("DOMContentLoaded", () => {
  console.log("Todo app ishga tushdi.");
});
`,
  "static/script.ts": `document.addEventListener("DOMContentLoaded", () => {
  console.log("Todo app ishga tushdi.");
});
`,
  "static/style.css": `body {
  margin: 0;
  min-height: 100vh;
  font-family: Arial, Helvetica, sans-serif;
  background: #090d27;
  color: #ffffff;
}
`,
  "go.mod": `module golang-todo-app

go 1.24
`,
  "go.sum": `// Go module dependencies
`,
  "golang-todo-app": `golang-todo-app executable
`,
  "main.go": `package main

import "fmt"

func main() {
\tfmt.Println("Todo app")
}
`,
};

for (const folder of folders) {
  fs.mkdirSync(path.join(root, folder), { recursive: true });
}

for (const [relativePath, content] of Object.entries(files)) {
  const filePath = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
}

function git(args, options = {}) {
  return execFileSync("git", args, {
    cwd: root,
    encoding: "utf8",
    stdio: options.quiet ? "pipe" : "inherit",
  });
}

try {
  git(["rev-parse", "--is-inside-work-tree"], { quiet: true });
} catch {
  git(["init"], { quiet: true });
}

try {
  git(["config", "user.email"], { quiet: true });
} catch {
  git(["config", "user.email", "copilot@example.com"]);
  git(["config", "user.name", "Copilot"]);
}

git(["add", "--all"]);

try {
  git([
    "diff",
    "--cached",
    "--quiet",
  ], { quiet: true });

  console.log("O'zgarish yo'q. Git commit yaratilmaydi.");
} catch {
  git([
    "commit",
    "-m",
    "Create lesson project files",
    "-m",
    "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
  ]);
  console.log("Barcha papka va fayllar yaratildi va commit qilindi.");
}