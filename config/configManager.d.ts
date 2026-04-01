/**
 * YAML Configuration Manager
 * Handles loading and parsing workflow configuration files
 */
export interface WorkflowDefinition {
    name: string;
    description: string;
    agents: AgentDefinition[];
    config?: Record<string, unknown>;
}
export interface AgentDefinition {
    type: 'coder' | 'tester' | 'documenter' | 'mcp_index' | 'git_push';
    task: string;
    config?: Record<string, unknown>;
}
export declare class ConfigManager {
    private workflows;
    constructor();
    loadWorkflow(filePath: string): Promise<WorkflowDefinition>;
    getWorkflow(id: string): WorkflowDefinition | undefined;
    listWorkflows(): string[];
    parseWorkflow(yamlContent: string): WorkflowDefinition;
}
//# sourceMappingURL=configManager.d.ts.map