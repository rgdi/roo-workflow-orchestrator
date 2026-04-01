"use strict";
/**
 * Roo Workflow Orchestrator - VS Code Extension
 * Main entry point for the extension
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const workflowEngine_1 = require("./core/workflowEngine");
const logger_1 = require("./logging/logger");
const configManager_1 = require("./config/configManager");
/**
 * Main extension activation function
 * Called when VS Code activates the extension
 */
function activate(context) {
    logger_1.Logger.info('Roo Workflow Orchestrator activated');
    // Initialize configuration manager
    const configManager = new configManager_1.ConfigManager();
    // Initialize workflow engine
    const workflowEngine = new workflowEngine_1.WorkflowEngine(configManager);
    // Register commands
    registerCommands(context, workflowEngine);
    // Register sidebar provider
    registerSidebar(context, workflowEngine);
    // Register status bar item
    registerStatusBar(context, workflowEngine);
    logger_1.Logger.info('Roo Workflow Orchestrator initialized successfully');
}
/**
 * Register VS Code commands
 */
function registerCommands(context, workflowEngine) {
    // Start workflow orchestrator command
    const startCommand = vscode.commands.registerCommand('roo-workflow-orchestrator.start', async () => {
        logger_1.Logger.info('Starting Workflow Orchestrator');
        await workflowEngine.start();
        vscode.window.showInformationMessage('Roo Workflow Orchestrator started! Check the sidebar for workflow management.');
    });
    // Run workflow command
    const runWorkflowCommand = vscode.commands.registerCommand('roo-workflow-orchestrator.runWorkflow', async () => {
        const workflowFile = await vscode.window.showOpenDialog({
            title: 'Select Workflow File',
            filters: { 'YAML': ['yaml', 'yml'] },
            defaultUri: vscode.workspace.workspaceFolders?.[0]?.uri
        });
        if (workflowFile && workflowFile[0]) {
            logger_1.Logger.info(`Running workflow: ${workflowFile[0].fsPath}`);
            await workflowEngine.runWorkflow(workflowFile[0].fsPath);
        }
    });
    // Stop workflow command
    const stopCommand = vscode.commands.registerCommand('roo-workflow-orchestrator.stop', async () => {
        logger_1.Logger.info('Stopping Workflow Orchestrator');
        await workflowEngine.stop();
        vscode.window.showInformationMessage('Roo Workflow Orchestrator stopped.');
    });
    // Register all commands to context
    context.subscriptions.push(startCommand, runWorkflowCommand, stopCommand);
}
/**
 * Register sidebar provider
 */
function registerSidebar(context, workflowEngine) {
    // Create webview for sidebar
    const sidebarProvider = new WorkflowSidebarProvider(workflowEngine);
    vscode.window.registerWebviewViewProvider('roo-workflow-orchestrator.sidebar', sidebarProvider);
    context.subscriptions.push(sidebarProvider);
}
/**
 * Register status bar item
 */
function registerStatusBar(context, workflowEngine) {
    const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
    statusBarItem.text = '$(play) Roo Workflow';
    statusBarItem.command = 'roo-workflow-orchestrator.start';
    statusBarItem.tooltip = 'Start Workflow Orchestrator';
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);
}
/**
 * Workflow sidebar provider
 */
class WorkflowSidebarProvider {
    workflowEngine;
    _dispose;
    constructor(workflowEngine) {
        this.workflowEngine = workflowEngine;
    }
    resolveWebviewView(webviewView) {
        webviewView.webview.options = {
            enableScripts: true
        };
        webviewView.webview.html = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body {
                        padding: 20px;
                        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    }
                    h2 { margin-top: 0; }
                    .status { 
                        padding: 10px; 
                        background: #2d2d2d; 
                        border-radius: 5px;
                        margin-bottom: 20px;
                    }
                    button {
                        padding: 10px 20px;
                        background: #007acc;
                        color: white;
                        border: none;
                        border-radius: 5px;
                        cursor: pointer;
                    }
                    button:hover { background: #005a9e; }
                </style>
            </head>
            <body>
                <h2>Roo Workflow Orchestrator</h2>
                <div class="status" id="status">Ready</div>
                <button onclick="startWorkflow()">Start</button>
                <button onclick="runWorkflow()">Run Workflow</button>
                <script>
                    function startWorkflow() {
                        vscode.postMessage({ command: 'start' });
                    }
                    function runWorkflow() {
                        vscode.postMessage({ command: 'run' });
                    }
                </script>
            </body>
            </html>
        `;
        // Handle messages from webview
        webviewView.webview.onDidReceiveMessage(async (message) => {
            switch (message.command) {
                case 'start':
                    await this.workflowEngine.start();
                    break;
                case 'run':
                    vscode.commands.executeCommand('roo-workflow-orchestrator.runWorkflow');
                    break;
            }
        });
    }
    dispose() {
        if (this._dispose) {
            this._dispose();
        }
    }
}
/**
 * Extension deactivation function
 * Called when VS Code deactivates the extension
 */
function deactivate() {
    logger_1.Logger.info('Roo Workflow Orchestrator deactivated');
}
//# sourceMappingURL=extension.js.map