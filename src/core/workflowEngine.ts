/**
 * Core Workflow Engine
 * Main orchestration engine for executing workflows
 */

import { Logger } from '../logging/logger';
import { ConfigManager } from '../config/configManager';
import * as vscode from 'vscode';

export class WorkflowEngine {
    private isRunning: boolean = false;
    private currentWorkflow: string | null = null;

    constructor(private configManager: ConfigManager) {
        Logger.info('WorkflowEngine initialized');
    }

    async start(): Promise<void> {
        this.isRunning = true;
        Logger.info('Workflow engine started');
        
        vscode.window.showInformationMessage('Workflow engine started');
    }

    async stop(): Promise<void> {
        this.isRunning = false;
        Logger.info('Workflow engine stopped');
    }

    async runWorkflow(workflowPath: string): Promise<void> {
        if (!this.isRunning) {
            vscode.window.showWarningMessage('Workflow engine is not running. Start it first.');
            return;
        }

        this.currentWorkflow = workflowPath;
        Logger.info(`Running workflow: ${workflowPath}`);

        try {
            // Load and execute workflow
            await this.configManager.loadWorkflow(workflowPath);
            vscode.window.showInformationMessage(`Workflow completed: ${workflowPath}`);
        } catch (error) {
            Logger.error(`Workflow failed: ${error}`);
            vscode.window.showErrorMessage(`Workflow failed: ${error}`);
        }
    }

    getStatus(): { isRunning: boolean; currentWorkflow: string | null } {
        return {
            isRunning: this.isRunning,
            currentWorkflow: this.currentWorkflow
        };
    }
}