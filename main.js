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
  <main class="code-page">
    <h1>Todo App Fayllari</h1>

    <section class="code-card">
      <h2>html/index.html</h2>
      <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="uz"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;title&gt;Todo App&lt;/title&gt;
  &lt;link rel="stylesheet" href="../static/style.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Todo List&lt;/h1&gt;
  &lt;script src="../static/script.js"&gt;&lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
    </section>

    <section class="code-card">
      <h2>static/script.js</h2>
      <pre><code>document.addEventListener("DOMContentLoaded", () =&gt; {
  console.log("Todo app ishga tushdi.");
});</code></pre>
    </section>

    <section class="code-card">
      <h2>static/script.ts</h2>
      <pre><code>document.addEventListener("DOMContentLoaded", () =&gt; {
  console.log("Todo app ishga tushdi.");
});</code></pre>
    </section>

    <section class="code-card">
      <h2>static/style.css</h2>
      <pre><code>body {
  margin: 0;
  min-height: 100vh;
  font-family: Arial, Helvetica, sans-serif;
  background: #090d27;
  color: #ffffff;
}</code></pre>
    </section>

    <section class="code-card">
      <h2>go.mod</h2>
      <pre><code>module golang-todo-app

go 1.24</code></pre>
    </section>

    <section class="code-card">
      <h2>go.sum</h2>
      <pre><code>// Go module dependencies</code></pre>
    </section>

    <section class="code-card">
      <h2>golang-todo-app</h2>
      <pre><code>golang-todo-app executable</code></pre>
    </section>

    <section class="code-card">
      <h2>main.go</h2>
      <pre><code>package main

import "fmt"

func main() {
  fmt.Println("Todo app")
}</code></pre>
    </section>
  </main>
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

.code-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 24px;
}

.code-page h1 {
  margin-top: 0;
}

.code-card {
  margin: 18px 0;
  border: 1px solid #343a55;
  border-radius: 8px;
  background: #11162f;
  overflow: hidden;
}

.code-card h2 {
  margin: 0;
  padding: 10px 14px;
  border-bottom: 1px solid #343a55;
  font-size: 16px;
  background: #171d3b;
}

.code-card pre {
  margin: 0;
  padding: 16px;
  overflow-x: auto;
  color: #dfe5ff;
  line-height: 1.5;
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