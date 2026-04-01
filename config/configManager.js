"use strict";
/**
 * YAML Configuration Manager
 * Handles loading and parsing workflow configuration files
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
exports.ConfigManager = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const yaml = __importStar(require("yaml"));
const logger_1 = require("../logging/logger");
class ConfigManager {
    workflows = new Map();
    constructor() {
        logger_1.Logger.info('ConfigManager initialized');
    }
    async loadWorkflow(filePath) {
        try {
            const content = await fs.promises.readFile(filePath, 'utf-8');
            const workflow = yaml.parse(content);
            if (!workflow.name || !workflow.agents) {
                throw new Error('Invalid workflow format: missing name or agents');
            }
            const workflowId = path.basename(filePath, path.extname(filePath));
            this.workflows.set(workflowId, workflow);
            logger_1.Logger.info(`Loaded workflow: ${workflowId}`);
            return workflow;
        }
        catch (error) {
            logger_1.Logger.error(`Failed to load workflow: ${error}`);
            throw error;
        }
    }
    getWorkflow(id) {
        return this.workflows.get(id);
    }
    listWorkflows() {
        return Array.from(this.workflows.keys());
    }
    parseWorkflow(yamlContent) {
        const workflow = yaml.parse(yamlContent);
        if (!workflow.name || !workflow.agents) {
            throw new Error('Invalid workflow format: missing name or agents');
        }
        return workflow;
    }
}
exports.ConfigManager = ConfigManager;
//# sourceMappingURL=configManager.js.map