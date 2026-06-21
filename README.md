# Agile Governance CLI (`governance-audit`)

A developer-focused command-line tool designed to audit software repositories for Agile process hygiene, delivery risks, and compliance with team conventions. By orchestrating a swarm of specialized AI agents powered by Google's Gemini, this tool analyzes repository telemetry and documentation to generate a unified markdown report.

## 🚀 Features

- **Velocity Sentinel Agent**: Audits recent git logs (the last 15 commits) for ticket tracking tags (e.g., Jira keys like `PROJ-123`) and computes a commit discipline ratio.
- **Quality Auditor Agent**: Analyzes your project requirements documentation (e.g., `docs/requirements.md`) to verify the Definition of Done (DoD), identifying stories lacking acceptance criteria or completed tasks lacking traceable implementations.
- **Automated AI Swarm Report**: Synthesizes findings from both agents using Gemini to generate a comprehensive Agile Governance report highlighted with delivery risks and recommendations.

---

## 🛠️ Prerequisites

1. **Node.js**: Version 18.x or higher.
2. **Git**: Installed and initialized in the target repository to be audited.
3. **Gemini API Key**: Access to the Gemini API.

---

## 📦 Installation & Setup

1. **Clone and Install Dependencies**
   In the repository root directory, run:
   ```bash
   npm install
   ```

2. **Configure API Credentials**
   Create a `.env` file in the root directory of this tool:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```
   *Alternatively, export the key in your terminal session:*
   ```bash
   # Unix/macOS
   export GEMINI_API_KEY="your_api_key"

   # Windows PowerShell
   $env:GEMINI_API_KEY="your_api_key"
   ```

---

## 💻 Usage

To run the audit on any git repository:

1. **Run directly from this repository**
   ```bash
   node bin/cli.js
   ```

2. **Run as a globally linked CLI tool**
   Link the package to your local environment:
   ```bash
   npm link
   ```
   Now you can navigate to **any other target repository** on your machine and execute:
   ```bash
   governance-audit
   ```

### Target Requirements File (Optional)
For the **Quality Auditor** to check requirements, place a `requirements.md` file inside a `docs` folder at the root of the target repository:
```markdown
# Target Repo Root
├── docs/
│   └── requirements.md
├── .git/
└── ...
```

---

## 🔍 How It Works

1. **Prompt Loading**: The CLI reads the agent personas from [velocity-sentinel.md](file:///d:/Sumit/ai/rajesh/agileai/agile-governance-cli/prompts/velocity-sentinel.md) and [quality-auditor.md](file:///d:/Sumit/ai/rajesh/agileai/agile-governance-cli/prompts/quality-auditor.md).
2. **Telemetry Gathering**: It automatically queries git for the latest 15 commits (`git log --oneline -n 15`).
3. **Context Matching**: It scans the current working directory for `docs/requirements.md`.
4. **Orchestrated Swarm Execution**: It sends the context to `gemini-2.5-flash` using `@google/genai` to generate a compiled report of delivery risks and process anomalies.

---

## 📂 Project Structure

- [bin/cli.js](file:///d:/Sumit/ai/rajesh/agileai/agile-governance-cli/bin/cli.js): CLI entrypoint executing the core script.
- [src/index.js](file:///d:/Sumit/ai/rajesh/agileai/agile-governance-cli/src/index.js): Main logic gathering git logs, reading files, and invoking the Gemini API.
- [prompts/](file:///d:/Sumit/ai/rajesh/agileai/agile-governance-cli/prompts/): System prompts defining sub-agent personas:
  - [velocity-sentinel.md](file:///d:/Sumit/ai/rajesh/agileai/agile-governance-cli/prompts/velocity-sentinel.md) (Git log auditor)
  - [quality-auditor.md](file:///d:/Sumit/ai/rajesh/agileai/agile-governance-cli/prompts/quality-auditor.md) (DoD and requirements validator)
