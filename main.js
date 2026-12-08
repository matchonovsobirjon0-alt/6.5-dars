const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const files = require("./project-files");

const root = __dirname;

const folders = ["html", "static"];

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