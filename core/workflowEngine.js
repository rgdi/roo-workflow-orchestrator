"use strict";
/**
 * Core Workflow Engine
 * Main orchestration engine for executing workflows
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
exports.WorkflowEngine = void 0;
const logger_1 = require("../logging/logger");
const vscode = __importStar(require("vscode"));
class WorkflowEngine {
    configManager;
    isRunning = false;
    currentWorkflow = null;
    constructor(configManager) {
        this.configManager = configManager;
        logger_1.Logger.info('WorkflowEngine initialized');
    }
    async start() {
        this.isRunning = true;
        logger_1.Logger.info('Workflow engine started');
        vscode.window.showInformationMessage('Workflow engine started');
    }
    async stop() {
        this.isRunning = false;
        logger_1.Logger.info('Workflow engine stopped');
    }
    async runWorkflow(workflowPath) {
        if (!this.isRunning) {
            vscode.window.showWarningMessage('Workflow engine is not running. Start it first.');
            return;
        }
        this.currentWorkflow = workflowPath;
        logger_1.Logger.info(`Running workflow: ${workflowPath}`);
        try {
            // Load and execute workflow
            await this.configManager.loadWorkflow(workflowPath);
            vscode.window.showInformationMessage(`Workflow completed: ${workflowPath}`);
        }
        catch (error) {
            logger_1.Logger.error(`Workflow failed: ${error}`);
            vscode.window.showErrorMessage(`Workflow failed: ${error}`);
        }
    }
    getStatus() {
        return {
            isRunning: this.isRunning,
            currentWorkflow: this.currentWorkflow
        };
    }
}
exports.WorkflowEngine = WorkflowEngine;
//# sourceMappingURL=workflowEngine.js.map