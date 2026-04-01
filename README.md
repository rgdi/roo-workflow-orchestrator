# Roo Workflow Orchestrator

A powerful VS Code Extension for workflow orchestration with agent-based automation. This extension provides a modular workflow engine that executes complex automation tasks through configurable YAML-based workflows, with support for GitHub integration, MCP (Model Context Protocol), and chat-driven interfaces.

## Table of Contents

- [Architecture Overview](#architecture-overview)
- [Folder Structure](#folder-structure)
- [Features](#features)
- [YAML Configuration Examples](#yaml-configuration-examples)
- [Agent Prompt Definitions](#agent-prompt-definitions)
- [Usage Instructions](#usage-instructions)
- [VS Code Commands](#vs-code-commands)
- [Design Principles](#design-principles)
- [API Reference](#api-reference)
- [Installation](#installation)
- [Development](#development)

---

## Architecture Overview

The Roo Workflow Orchestrator follows a modular, agent-based architecture designed for scalability and extensibility. The system is composed of several interconnected modules that work together to execute complex workflows.

### Core Components

```
┌─────────────────────────────────────────────────────────────┐
│                    Extension Entry Point                    │
│                      (extension.ts)                        │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌───────────────┐   ┌─────────────────┐   ┌────────────────┐
│  UI Dashboard │   │ Chat Interpreter │   │ Config Manager│
│   (dashboard) │   │(workflowInterpret)│   │(configManager)│
└───────────────┘   └─────────────────┘   └────────────────┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              │
                              ▼
              ┌───────────────────────────────┐
              │      Workflow Engine         │
              │     (workflowEngine.ts)      │
              └───────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌───────────────┐   ┌─────────────────┐   ┌────────────────┐
│    Agents     │   │     GitHub      │   │     MCP       │
│              │   │  Integration   │   │    Server     │
│ - Coder      │   │(githubIntegration)│  │ (mcpServer)   │
│ - Tester     │   │                 │   │              │
│ - Documenter │   │                 │   │              │
│ - McpIndex  │   │                 │   │              │
│ - GitPush   │   │                 │   │              │
└───────────────┘   └─────────────────┘   └────────────────┘
                              │
                              ▼
              ┌───────────────────────────────┐
              │    Git Automation Layer      │
              │      (git/branch.ts)         │
              └───────────────────────────────┘
```

### Module Responsibilities

| Module | Responsibility | Key Classes |
|--------|---------------|-------------|
| **Workflow Engine** | Orchestrates workflow execution, manages state | [`WorkflowEngine`](src/core/workflowEngine.ts) |
| **Agents** | Execute specialized tasks (code, test, document, etc.) | [`CoderAgent`](src/agents/coder.ts), [`TesterAgent`](src/agents/tester.ts), [`DocumenterAgent`](src/agents/documenter.ts), [`McpIndexAgent`](src/agents/mcp_index.ts), [`GitPushAgent`](src/agents/git_push.ts) |
| **Config Manager** | Parse and manage YAML workflow definitions | [`ConfigManager`](src/config/configManager.ts) |
| **GitHub Integration** | Handle GitHub API operations | [`GitHubIntegration`](src/github/githubIntegration.ts) |
| **MCP Server** | Model Context Protocol support | [`McpServer`](src/mcp/mcpServer.ts) |
| **Chat Interpreter** | Natural language to workflow conversion | [`WorkflowInterpreter`](src/chat/workflowInterpreter.ts) |
| **UI Dashboard** | Visual workflow monitoring | [`dashboard`](src/ui/dashboard.ts) |

---

## Folder Structure

```
roo-workflow-orchestrator/
├── src/                           # TypeScript source files
│   ├── agents/                    # Agent implementations
│   │   ├── coder.ts              # Coder agent - code generation
│   │   ├── documenter.ts        # Documenter agent - docs generation
│   │   ├── git_push.ts          # Git push agent - Git operations
│   │   ├── mcp_index.ts         # MCP index agent - indexing tasks
│   │   └── tester.ts            # Tester agent - test execution
│   ├── chat/                     # Chat-driven workflow interpreter
│   │   └── workflowInterpreter.ts
│   ├── config/                  # Configuration management
│   │   └── configManager.ts      # YAML configuration parser
│   ├── core/                     # Core workflow engine
│   │   └── workflowEngine.ts
│   ├── git/                      # Git automation
│   │   └── branch.ts           # Branch operations
│   ├── github/                   # GitHub integration
│   │   └── githubIntegration.ts
│   ├── logging/                   # Logging system
│   │   └── logger.ts
│   ├── mcp/                      # MCP server support
│   │   └── mcpServer.ts
│   ├── ui/                       # UI components
│   │   └── dashboard.ts
│   └── extension.ts              # VS Code extension entry point
├── workflows/                    # Workflow YAML definitions
│   └── example.yaml
├── package.json                 # Extension manifest
├── tsconfig.json               # TypeScript configuration
├── extension.js               # Compiled JavaScript output
└── README.md                  # This documentation
```

### Directory Purposes

| Directory | Purpose | Contents |
|-----------|---------|----------|
| [`src/agents/`](src/agents/) | Specialized automation agents | 5 agent implementations |
| [`src/chat/`](src/chat/) | Natural language processing | Workflow interpreter |
| [`src/config/`](src/config/) | Configuration parsing | YAML workflow loader |
| [`src/core/`](src/core/) | Orchestration engine | Workflow execution engine |
| [`src/git/`](src/git/) | Git operations | Branch management |
| [`src/github/`](src/github/) | GitHub API integration | Repository/PR operations |
| [`src/logging/`](src/logging/) | Logging system | Structured logging |
| [`src/mcp/`](src/mcp/) | MCP protocol | Server implementation |
| [`src/ui/`](src/ui/) | Visual interface | Dashboard components |
| [`workflows/`](workflows/) | Workflow definitions | YAML config files |

---

## Features

The Roo Workflow Orchestrator provides a comprehensive set of features for workflow automation:

### Core Features

1. **Modular Agent System**
   - Specialized agents for different tasks
   - Extensible agent architecture
   - Agent-specific configurations

2. **Workflow Engine**
   - YAML-based workflow definitions
   - Sequential and parallel execution
   - Workflow state management

3. **GitHub Integration**
   - Repository operations
   - Branch management
   - Pull request creation
   - Commit management

4. **MCP (Model Context Protocol) Support**
   - MCP server integration
   - Context-aware AI workflows
   - Index management

5. **Chat-Driven Interface**
   - Natural language workflow commands
   - Conversational workflow execution
   - Chat-based monitoring

6. **Git Automation**
   - Branch creation and management
   - Commit operations
   - Push/pull workflows

7. **Roo Code Integration**
   - Seamless Roo Code compatibility
   - Shared context and state
   - Integrated notifications

### Advanced Features

- **Toggle Steps**: Enable/disable workflow steps dynamically
- **Custom Prompts**: Customize agent behavior with custom prompts
- **Multiple Workflows**: Support for multiple concurrent workflows
- **Observable Execution**: Real-time workflow monitoring
- **Safe Execution**: Sandboxed agent operations

---

## YAML Configuration Examples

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
  - type: mcp_index
    task: Index project
  - type: git_push
    task: Push changes
    config:
      branch: main
```

### Advanced Workflow with Steps Toggle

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
      
      Use TypeScript and follow the project's coding standards.
    config:
      language: typescript
      priority: high
      
  - type: tester
    id: run-tests
    enabled: true
    task: "Run comprehensive test suite"
    prompt: |
      Run all tests including unit, integration, and E2E tests.
      Ensure 100% code coverage for the new feature.
    config:
      framework: vitest
      coverage: true
      
  - type: documenter
    id: generate-docs
    enabled: true
    task: "Generate API documentation"
    prompt: |
      Generate OpenAPI documentation for all new endpoints.
      Include request/response schemas and examples.
    config:
      format: openapi
      
  - type: git_push
    id: push-changes
    enabled: true
    task: "Push changes to remote"
    prompt: |
      Create a feature branch, commit all changes with 
      descriptive messages, and push to origin.
    config:
      branch: feature/auth
      createPR: true
      prTitle: "Feature: Authentication Module"
```

### Workflow with Custom Prompts

```yaml
name: custom-agent-workflow
description: Workflow demonstrating custom prompt customization
agents:
  - type: coder
    task: Write production code
    prompt: |
      You are a senior software engineer with expertise in:
      - TypeScript and Node.js
      - Clean Architecture patterns
      - Test-driven development
      
      When writing code:
      1. Use strict type checking
      2. Add comprehensive JSDoc comments
      3. Implement proper error handling
      4. Write unit tests alongside code
      
      Current task: Implement user authentication
    config:
      language: typescript
      strictMode: true
      
  - type: tester
    task: Run and analyze tests
    prompt: |
      You are a QA engineer focused on:
      - Edge case analysis
      - Security testing
      - Performance benchmarking
      
      Analyze the authentication module and identify:
      1. Potential security vulnerabilities
      2. Performance bottlenecks
      3. Edge cases not covered
      
      Report findings with severity levels.
    config:
      framework: vitest
      securityScan: true
```

### Multi-Workflow Configuration

```yaml
name: ci-cd-pipeline
description: Full CI/CD pipeline workflow
triggers:
  - type: push
    branches: [main, develop]
  - type: pullRequest
    branches: [feature/*]

agents:
  - type: tester
    task: Run CI pipeline
    config:
      stages:
        - lint
        - test
        - build
        - deploy
        
  - type: mcp_index
    task: Update search index
    config:
      indexName: production
      
  - type: git_push
    task: Deploy to production
    config:
      environment: production
```

---

## Agent Prompt Definitions

Each agent can be customized with specific prompts to modify its behavior:

### Agent Prompt Structure

```yaml
agents:
  - type: <agent-type>
    task: <task-description>
    prompt: |
      <custom-prompt-instructions>
    config:
      <agent-specific-config>
```

### Available Agent Types

| Agent Type | Purpose | Default Task |
|-----------|---------|--------------|
| `coder` | Code generation and modification | Implement features |
| `tester` | Test execution and analysis | Run tests |
| `documenter` | Documentation generation | Generate docs |
| `mcp_index` | Index management | Index project |
| `git_push` | Git operations | Push changes |

### Custom Prompt Examples

#### Coder Agent Custom Prompt

```yaml
- type: coder
  task: Implement secure API endpoint
  prompt: |
    Role: Senior Security Engineer
    Expertise: OAuth 2.0, JWT, Security Best Practices
    
    Guidelines:
    - Validate all inputs
    - Use parameterized queries
    - Implement rate limiting
    - Add security headers
    
    Output: Complete TypeScript implementation
  config:
    language: typescript
    securityLevel: high
```

#### Tester Agent Custom Prompt

```yaml
- type: tester
  task: Security audit
  prompt: |
    Role: Security Auditor
    Focus Areas:
    - SQL injection
    - XSS vulnerabilities
    - CSRF protection
    - Authentication bypass
    
    Provide detailed findings with:
    - Severity (Critical/High/Medium/Low)
    - Reproduction steps
    - Remediation recommendations
  config:
    framework: vitest
    securityScan: true
```

---

## Usage Instructions

### Installation

1. **Clone or Download**
   ```bash
   git clone https://github.com/rooveterinaryinc/roo-workflow-orchestrator.git
   cd roo-workflow-orchestrator
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Compile TypeScript**
   ```bash
   npm run compile
   ```

4. **Launch in Development Mode**
   - Press `F5` in VS Code
   - Or use "Debug: Start Debugging" from Command Palette

### Configuration

1. **Create Workflow Files**
   - Place YAML files in the `workflows/` directory
   - Follow the YAML configuration format

2. **Configure GitHub Integration**
   - Add GitHub token to VS Code settings
   - Or use environment variable `GITHUB_TOKEN`

3. **Configure MCP Server** (optional)
   - Set MCP server endpoint in settings
   - Configure server parameters

### Running a Workflow

#### Method 1: Command Palette

1. Open Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)
2. Type "Start Workflow Orchestrator"
3. Select the command
4. Choose a workflow from the list
5. Click "Run Workflow"

#### Method 2: Sidebar

1. Open the Workflow Orchestrator sidebar
2. Browse available workflows
3. Click on a workflow to select it
4. Click "Execute" to run

#### Method 3: Chat Interface

1. Open the chat panel
2. Type a natural language command:
   - "Run the feature development workflow"
   - "Execute the CI pipeline"
   - "Run tests and generate docs"
3. The interpreter converts your request to a workflow

#### Method 4: Custom Command

1. Open Command Palette
2. Type "Run Workflow"
3. Enter the workflow file path
4. Press Enter to execute

---

## VS Code Commands

The extension provides the following VS Code commands:

| Command | ID | Description |
|---------|---|-------------|
| **Start Workflow Orchestrator** | `roo-workflow-orchestrator.start` | Initialize and start the workflow engine |
| **Run Workflow** | `roo-workflow-orchestrator.runWorkflow` | Execute a specific workflow |
| **Stop Workflow** | `roo-workflow-orchestrator.stop` | Stop the currently running workflow |

### Activation Events

- `onCommand:roo-workflow-orchestrator.start`
- `onCommand:roo-workflow-orchestrator.runWorkflow`
- `onView:roo-workflow-orchestrator.sidebar`

---

## Design Principles

The Roo Workflow Orchestrator adheres to core design principles:

### 1. Extensible

- Plugin-based agent architecture
- Custom agent registration
- Configurable workflows
- Open for community contributions

```
Extensibility Examples:
├── Custom agents can be added by implementing Agent interface
├── New workflow triggers can be registered
├── Custom parsers for different config formats
└── Pluggable notification systems
```

### 2. Declarative

- YAML-based workflow definitions
- Configuration-driven execution
- Intent-based programming
- Human-readable specifications

```yaml
# Declarative workflow definition
name: declarative-workflow
agents:
  - type: coder
    task: Define what, not how
```

### 3. Agent-Based

- Specialized agents for specific tasks
- Agent collaboration workflows
- Clear separation of concerns
- Autonomous task execution

```
Agent Collaboration:
Coder → Tester → Documenter → GitPush
  ↓        ↓          ↓          ↓
Result  Result     Result    Result
```

### 4. Scalable

- Concurrent workflow execution
- Distributed agent support
- Horizontal scaling with MCP
- Resource-efficient execution

```
Scaling Strategies:
├── Parallel agent execution
├── Workflow queuing
├── MCP server clustering
└── Cached agent states
```

### 5. Safe Execution

- Sandboxed agent operations
- Permission management
- Audit logging
- Rollback capabilities

```
Safety Features:
├── Agent permission scopes
├── Workflow validation before execution
├── Timeout protection
└── Automatic cleanup on failure
```

### 6. Observable

- Real-time progress tracking
- Comprehensive logging
- Status dashboard
- Execution history

```
Observability:
├── Live workflow status
├── Agent execution logs
├── Performance metrics
└── Historical analytics
```

---

## API Reference

### Core Classes

#### WorkflowEngine

Main orchestration engine for executing workflows.

```typescript
import { WorkflowEngine } from './core/workflowEngine';

const engine = new WorkflowEngine(configManager);

await engine.start();
await engine.runWorkflow('workflow.yaml');
await engine.stop();

const status = engine.getStatus();
```

**Methods:**

| Method | Signature | Description |
|--------|-----------|-------------|
| `start` | `async start(): Promise<void>` | Start the workflow engine |
| `stop` | `async stop(): Promise<void>` | Stop the workflow engine |
| `runWorkflow` | `async runWorkflow(workflowPath: string): Promise<void>` | Execute a workflow |
| `getStatus` | `getStatus(): { isRunning: boolean; currentWorkflow: string \| null }` | Get engine status |

---

#### ConfigManager

Handles loading and parsing workflow configuration files.

```typescript
import { ConfigManager } from './config/configManager';

const config = new ConfigManager();

const workflow = await config.loadWorkflow('workflows/example.yaml');
const retrieved = config.getWorkflow('example');
const list = config.listWorkflows();
```

**Methods:**

| Method | Signature | Description |
|--------|-----------|-------------|
| `loadWorkflow` | `async loadWorkflow(filePath: string): Promise<WorkflowDefinition>` | Load workflow from file |
| `getWorkflow` | `getWorkflow(id: string): WorkflowDefinition \| undefined` | Get workflow by ID |
| `listWorkflows` | `listWorkflows(): string[]` | List all loaded workflows |
| `parseWorkflow` | `parseWorkflow(yamlContent: string): WorkflowDefinition` | Parse YAML content |

---

#### Agent Interfaces

All agents implement the base agent interface with `execute()` method.

```typescript
interface Agent {
  execute(task: string): Promise<void>;
}
```

**Available Agents:**

| Agent | File | Purpose |
|-------|------|---------|
| `CoderAgent` | [`src/agents/coder.ts`](src/agents/coder.ts) | Code generation |
| `TesterAgent` | [`src/agents/tester.ts`](src/agents/tester.ts) | Test execution |
| `DocumenterAgent` | [`src/agents/documenter.ts`](src/agents/documenter.ts) | Documentation |
| `McpIndexAgent` | [`src/agents/mcp_index.ts`](src/agents/mcp_index.ts) | Indexing |
| `GitPushAgent` | [`src/agents/git_push.ts`](src/agents/git_push.ts) | Git operations |

---

### Type Definitions

#### WorkflowDefinition

```typescript
interface WorkflowDefinition {
  name: string;
  description: string;
  agents: AgentDefinition[];
  config?: Record<string, unknown>;
  settings?: WorkflowSettings;
  triggers?: TriggerDefinition[];
}
```

#### AgentDefinition

```typescript
interface AgentDefinition {
  type: 'coder' | 'tester' | 'documenter' | 'mcp_index' | 'git_push';
  id?: string;
  task: string;
  prompt?: string;
  config?: Record<string, unknown>;
  enabled?: boolean;
}
```

#### WorkflowSettings

```typescript
interface WorkflowSettings {
  continueOnError?: boolean;
  parallelExecution?: boolean;
  timeout?: number;
  maxRetries?: number;
}
```

---

### Integration Classes

#### GitHubIntegration

```typescript
import { GitHubIntegration } from './github/githubIntegration';

const github = new GitHubIntegration();
await github.connect(token);
// Repository operations...
```

#### McpServer

```typescript
import { McpServer } from './mcp/mcpServer';

const mcp = new McpServer();
await mcp.start();
// MCP server is ready...
```

#### WorkflowInterpreter

```typescript
import { WorkflowInterpreter } from './chat/workflowInterpreter';

const interpreter = new WorkflowInterpreter();
await interpreter.interpret("Run tests and generate documentation");
```

---

## Development

### Prerequisites

- **Node.js** (LTS version)
- **VS Code** (version 1.80.0 or later)
- **TypeScript** (^5.3.0)

### Building

```bash
# Compile TypeScript
npm run compile

# Watch for changes
npm run watch
```

### Testing

```bash
# Run tests
npm test
```

### Project Structure

```
src/
├── agents/       # Agent implementations
├── chat/        # Chat-driven workflows
├── config/      # Configuration management
├── core/        # Core engine
├── git/         # Git operations
├── github/      # GitHub API
├── logging/     # Logging utilities
├── mcp/         # MCP support
├── ui/          # Dashboard UI
└── extension.ts # Entry point
```

---

## License

MIT License - See [LICENSE](LICENSE) for details.

---

## Contributing

Contributions are welcome! Please open an issue or submit a pull request on GitHub.

### Ways to Contribute

- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation
- Create new agents

---

## Support

- **Documentation**: [Wiki](https://github.com/rooveterinaryinc/roo-workflow-orchestrator/wiki)
- **Issues**: [GitHub Issues](https://github.com/rooveterinaryinc/roo-workflow-orchestrator/issues)
- **Discussions**: [GitHub Discussions](https://github.com/rooveterinaryinc/roo-workflow-orchestrator/discussions)

---

*Built with ❤️ by [Roo Veterinary](https://roo.vet) - Empowering veterinary software development*