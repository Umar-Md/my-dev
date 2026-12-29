export const commands = [
  {
    category: "Git",
    items: [
      ["git status", "Inspect the working tree"],
      ["git switch -c feature/name", "Create a new branch"],
      ["git diff", "Inspect unstaged changes"],
      ["git log --oneline -10", "Recent commits"],
      ["git restore --staged FILE", "Unstage a file"],
      ["git fetch --all", "Update remote references"],
      ["git pull --ff-only", "Update without a merge commit"],
      ["git push -u origin BRANCH", "Push a branch"],
    ],
  },
  {
    category: "NPM",
    items: [
      ["npm ci", "Install exact lockfile dependencies"],
      ["npm run dev", "Start the development script"],
      ["npm run build", "Build production output"],
      ["npm ls --depth=0", "Inspect installed packages"],
      ["npm audit", "Review reported vulnerabilities"],
      ["npm outdated", "Review available upgrades"],
    ],
  },
  {
    category: "Python",
    items: [
      ["python -m venv .venv", "Create virtual environment"],
      ["source .venv/bin/activate", "Activate on Linux/macOS"],
      [".venv\\Scripts\\Activate.ps1", "Activate in PowerShell"],
      ["pip install -r requirements.txt", "Install requirements"],
      ["python -m pytest", "Run tests"],
      ["python -m pip list", "List installed packages"],
    ],
  },
  {
    category: "Terminal",
    items: [
      ["pwd", "Show current directory (Unix)"],
      ["ls -la", "List files (Unix)"],
      ["df -h", "Show disk usage (Unix)"],
      ["du -sh *", "Summarize directory sizes (Unix)"],
      ["Get-ChildItem", "List files in PowerShell"],
      ["Get-Location", "Current directory in PowerShell"],
      ["curl -I https://example.com", "Inspect HTTP headers"],
      ["docker ps", "List running containers"],
    ],
  },
];
