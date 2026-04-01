# Roo Workflow Orchestrator

![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![VS Code Extension](https://img.shields.io/badge/VS%20Code-Extension-blueviolet)
![License: MIT](https://img.shields.io/badge/License-MIT-green)
![Version](https://img.shields.io/badge/Version-1.0.0-orange)

<br />

```
╔══════════════════════════════════════════════════════════════════════════════╗
║                                                                              ║
║     ██████╗ ███████╗████████╗██████╗  ██████╗     ██████╗ ██╗   ██╗███████╗    ║
║     ██╔══██╗██╔════╝╚══██╔══╝██╔══██╗██╔═══██╗    ██╔══██╗██║   ██║██╔════╝    ║
║     ██████╔╝█████╗     ██║   ██████╔╝██║   ██║    ██████╔╝██║   ██║█████╗      ║
║     ██╔══██╗██╔══╝     ██║   ██╔══██╗██║   ██║    ██╔══██╗██║   ██║██╔══╝      ║
║     ██║  ██║███████╗   ██║   ██║  ██║╚██████╔╝    ██████╔╝╚██████╔╝███████╗    ║
║     ╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝     ╚═════╝  ╚═════╝ ╚══════╝    ║
║                                                                              ║
║          █████╗ ███████╗ ██████╗██╗██╗      ███████╗██╗     ██╗              ║
║         ██╔══██╗██╔════╝██╔════╝██║██║      ██╔════╝██║     ██╗              ║
║         ███████║█████╗  ██║  ███║██║█████╗ █████╗  ██║     ██╗              ║
║         ██╔══██║██╔══╝  ██║   ██║██║╚════╝ ██╔══╝  ██║     ██╗              ║
║         ██║  ██║███████╗╚██████╔╝██║      ███████╗███████╗███████╗          ║
║         ╚═╝  ╚═╝╚══════╝ ╚═════╝ ╚═╝      ╚══════╝╚══════╝╚══════╝          ║
║                                                                              ║
║                      🦕 Workflow Orchestrator 🦕                            ║
║                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

A powerful **VS Code Extension** for workflow orchestration with agent-based automation. This extension provides a modular workflow engine that executes complex automation tasks through configurable YAML-based workflows, with support for GitHub integration, MCP (Model Context Protocol), and chat-driven interfaces.

---

## ✨ Features

- ✅ **Modular Agent System** - Specialized agents for different tasks
- ✅ **Workflow Engine** - YAML-based workflow definitions
- ✅ **GitHub Integration** - Repository operations, PRs, branches
- ✅ **MCP Support** - Model Context Protocol integration
- ✅ **Chat-Driven Interface** - Natural language workflow commands
- ✅ **Git Automation** - Branch management, commits, push/pull
- ✅ **Roo Code Integration** - Seamless compatibility
- ✅ **Real-time Monitoring** - Observable execution with dashboard
- ✅ **Toggle Steps** - Enable/disable workflow steps dynamically
- ✅ **Custom Prompts** - Customize agent behavior

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/rgdi/roo-workflow-orchestrator.git
cd roo-workflow-orchestrator

# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Launch in VS Code (Press F5)
```

---

## 📦 Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/rgdi/roo-workflow-orchestrator.git
cd roo-workflow-orchestrator

# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Open in VS Code
code .
```

### Development Mode

1. Press `F5` in VS Code
2. Or use "Debug: Start Debugging" from Command Palette

---

## 📖 Usage Examples

### Basic Workflow

```yaml
name: example-workflow
description: Example workflow demonstrating basic functionality
agents:
  - type: coder
    task: Implement feature
    config:
      language: typescript
  - type: tester
    task: Run tests
    config:
      framework: vitest
  - type: documenter
    task: Generate documentation
```

### Advanced Workflow

```yaml
name: feature-development
description: Complete feature development workflow
settings:
  continueOnError: false
  parallelExecution: false

agents:
  - type: coder
    id: implement-feature
    enabled: true
    task: "Implement the new authentication feature"
    prompt: |
      Create a secure authentication module using JWT tokens.
      Include login, logout, and token refresh functionality.
    config:
      language: typescript
      priority: high
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Extension Entry Point                    │
│                      (extension.ts)                         │
└─────────────────────────────────────────────────────────────┘
                              │
      ┌───────────────────────┼───────────────────────┐
      │                       │                       │
      ▼                       ▼                       ▼
┌─────────────┐     ┌─────────────────┐     ┌────────────────┐
│   UI        │     │   Chat          │     │    Config     │
│  Dashboard  │     │  Interpreter    │     │    Manager     │
└─────────────┘     └─────────────────┘     └────────────────┘
      │                       │                       │
      └───────────────────────┼───────────────────────┘
                              │
                              ▼
              ┌───────────────────────────────┐
              │       Workflow Engine          │
              │     (workflowEngine.ts)        │
              └───────────────────────────────┘
                              │
      ┌───────────────────────┼───────────────────────┐
      │                       │                       │
      ▼                       ▼                       ▼
┌─────────────┐     ┌─────────────────┐     ┌────────────────┐
│   Agents    │     │    GitHub       │     │      MCP      │
│             │     │   Integration   │     │     Server    │
│ • Coder     │     │                 │     │               │
│ • Tester    │     │                 │     │               │
│ • Documenter│     │                 │     │               │
│ • McpIndex  │     │                 │     │               │
│ • GitPush   │     │                 │     │               │
└─────────────┘     └─────────────────┘     └────────────────┘
```

---

## 📁 Project Structure

```
roo-workflow-orchestrator/
├── src/
│   ├── agents/           # Agent implementations
│   │   ├── coder.ts      # Code generation
│   │   ├── tester.ts     # Test execution
│   │   ├── documenter.ts # Documentation
│   │   ├── mcp_index.ts  # Index management
│   │   └── git_push.ts   # Git operations
│   ├── chat/             # Chat-driven workflows
│   │   └── workflowInterpreter.ts
│   ├── config/           # Configuration management
│   │   └── configManager.ts
│   ├── core/             # Core engine
│   │   └── workflowEngine.ts
│   ├── git/              # Git operations
│   │   └── branch.ts
│   ├── github/           # GitHub API
│   │   └── githubIntegration.ts
│   ├── logging/          # Logging utilities
│   │   └── logger.ts
│   ├── mcp/              # MCP support
│   │   └── mcpServer.ts
│   ├── ui/               # Dashboard UI
│   │   └── dashboard.ts
│   └── extension.ts      # Entry point
├── workflows/            # YAML workflow definitions
├── package.json          # Extension manifest
├── tsconfig.json         # TypeScript config
└── README.md             # Documentation
```

---

## 💻 VS Code Commands

| Command | ID | Description |
|---------|---|-------------|
| **Start Workflow Orchestrator** | `roo-workflow-orchestrator.start` | Initialize the workflow engine |
| **Run Workflow** | `roo-workflow-orchestrator.runWorkflow` | Execute a workflow |
| **Stop Workflow** | `roo-workflow-orchestrator.stop` | Stop running workflow |

---

## 🔧 Development

### Prerequisites

- **Node.js** (LTS version)
- **VS Code** (version 1.80.0+)
- **TypeScript** (^5.3.0)

### Build Commands

```bash
# Compile TypeScript
npm run compile

# Watch for changes
npm run watch

# Run tests
npm test
```

---

## 📄 License

MIT License - See [LICENSE](LICENSE) for details.

---

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request on GitHub.

### Ways to Contribute

- 🐛 Report bugs
- 💡 Suggest features
- 📝 Improve documentation
- 🔧 Create new agents

---

## 📞 Support

- **Documentation**: [Wiki](https://github.com/rgdi/roo-workflow-orchestrator/wiki)
- **Issues**: [GitHub Issues](https://github.com/rgdi/roo-workflow-orchestrator/issues)
- **Discussions**: [GitHub Discussions](https://github.com/rgdi/roo-workflow-orchestrator/discussions)

---

<div align="center">

*Built with ❤️ by [Roo Veterinary](https://roo.vet) - Empowering veterinary software development*

</div>