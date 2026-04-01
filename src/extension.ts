/**
 * Roo Workflow Orchestrator - VS Code Extension
 * Main entry point for the extension
 */

import * as vscode from 'vscode';
import { WorkflowEngine } from './core/workflowEngine';
import { Logger } from './logging/logger';
import { ConfigManager } from './config/configManager';

/**
 * Main extension activation function
 * Called when VS Code activates the extension
 */
export function activate(context: vscode.ExtensionContext): void {
    Logger.info('Roo Workflow Orchestrator activated');

    // Initialize configuration manager
    const configManager = new ConfigManager();
    
    // Initialize workflow engine
    const workflowEngine = new WorkflowEngine(configManager);

    // Register commands
    registerCommands(context, workflowEngine);

    // Register sidebar provider
    registerSidebar(context, workflowEngine);

    // Register status bar item
    registerStatusBar(context, workflowEngine);

    Logger.info('Roo Workflow Orchestrator initialized successfully');
}

/**
 * Register VS Code commands
 */
function registerCommands(context: vscode.ExtensionContext, workflowEngine: WorkflowEngine): void {
    // Start workflow orchestrator command
    const startCommand = vscode.commands.registerCommand(
        'roo-workflow-orchestrator.start',
        async () => {
            Logger.info('Starting Workflow Orchestrator');
            await workflowEngine.start();
            
            vscode.window.showInformationMessage(
                'Roo Workflow Orchestrator started! Check the sidebar for workflow management.'
            );
        }
    );

    // Run workflow command
    const runWorkflowCommand = vscode.commands.registerCommand(
        'roo-workflow-orchestrator.runWorkflow',
        async () => {
            const workflowFile = await vscode.window.showOpenDialog({
                title: 'Select Workflow File',
                filters: { 'YAML': ['yaml', 'yml'] },
                defaultUri: vscode.workspace.workspaceFolders?.[0]?.uri
            });

            if (workflowFile && workflowFile[0]) {
                Logger.info(`Running workflow: ${workflowFile[0].fsPath}`);
                await workflowEngine.runWorkflow(workflowFile[0].fsPath);
            }
        }
    );

    // Stop workflow command
    const stopCommand = vscode.commands.registerCommand(
        'roo-workflow-orchestrator.stop',
        async () => {
            Logger.info('Stopping Workflow Orchestrator');
            await workflowEngine.stop();
            
            vscode.window.showInformationMessage('Roo Workflow Orchestrator stopped.');
        }
    );

    // Register all commands to context
    context.subscriptions.push(startCommand, runWorkflowCommand, stopCommand);
}

/**
 * Register sidebar provider
 */
function registerSidebar(context: vscode.ExtensionContext, workflowEngine: WorkflowEngine): void {
    // Create webview for sidebar
    const sidebarProvider = new WorkflowSidebarProvider(workflowEngine);
    
    vscode.window.registerWebviewViewProvider(
        'roo-workflow-orchestrator.sidebar',
        sidebarProvider
    );

    context.subscriptions.push(sidebarProvider);
}

/**
 * Register status bar item
 */
function registerStatusBar(context: vscode.ExtensionContext, workflowEngine: WorkflowEngine): void {
    const statusBarItem = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Left,
        100
    );
    
    statusBarItem.text = '$(play) Roo Workflow';
    statusBarItem.command = 'roo-workflow-orchestrator.start';
    statusBarItem.tooltip = 'Start Workflow Orchestrator';
    
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);
}

/**
 * Workflow sidebar provider
 */
class WorkflowSidebarProvider implements vscode.WebviewViewProvider {
    private _dispose?: () => void;

    constructor(private workflowEngine: WorkflowEngine) {}

    resolveWebviewView(webviewView: vscode.WebviewView): void {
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
        webviewView.webview.onDidReceiveMessage(async (message: { command: string }) => {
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

    dispose(): void {
        if (this._dispose) {
            this._dispose();
        }
    }
}

/**
 * Extension deactivation function
 * Called when VS Code deactivates the extension
 */
export function deactivate(): void {
    Logger.info('Roo Workflow Orchestrator deactivated');
}