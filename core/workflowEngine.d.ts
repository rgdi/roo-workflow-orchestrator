/**
 * Core Workflow Engine
 * Main orchestration engine for executing workflows
 */
import { ConfigManager } from '../config/configManager';
export declare class WorkflowEngine {
    private configManager;
    private isRunning;
    private currentWorkflow;
    constructor(configManager: ConfigManager);
    start(): Promise<void>;
    stop(): Promise<void>;
    runWorkflow(workflowPath: string): Promise<void>;
    getStatus(): {
        isRunning: boolean;
        currentWorkflow: string | null;
    };
}
//# sourceMappingURL=workflowEngine.d.ts.map