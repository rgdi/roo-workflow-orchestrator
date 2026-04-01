/**
 * YAML Configuration Manager
 * Handles loading and parsing workflow configuration files
 */

import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'yaml';
import { Logger } from '../logging/logger';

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

export class ConfigManager {
    private workflows: Map<string, WorkflowDefinition> = new Map();

    constructor() {
        Logger.info('ConfigManager initialized');
    }

    async loadWorkflow(filePath: string): Promise<WorkflowDefinition> {
        try {
            const content = await fs.promises.readFile(filePath, 'utf-8');
            const workflow = yaml.parse(content) as WorkflowDefinition;
            
            if (!workflow.name || !workflow.agents) {
                throw new Error('Invalid workflow format: missing name or agents');
            }

            const workflowId = path.basename(filePath, path.extname(filePath));
            this.workflows.set(workflowId, workflow);
            
            Logger.info(`Loaded workflow: ${workflowId}`);
            return workflow;
        } catch (error) {
            Logger.error(`Failed to load workflow: ${error}`);
            throw error;
        }
    }

    getWorkflow(id: string): WorkflowDefinition | undefined {
        return this.workflows.get(id);
    }

    listWorkflows(): string[] {
        return Array.from(this.workflows.keys());
    }

    parseWorkflow(yamlContent: string): WorkflowDefinition {
        const workflow = yaml.parse(yamlContent) as WorkflowDefinition;
        
        if (!workflow.name || !workflow.agents) {
            throw new Error('Invalid workflow format: missing name or agents');
        }
        
        return workflow;
    }
}