"use strict";
/**
 * Chat-Driven Workflow Interpreter
 * Interprets natural language commands and converts them to workflows
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkflowInterpreter = void 0;
const logger_1 = require("../logging/logger");
class WorkflowInterpreter {
    constructor() {
        logger_1.Logger.info('WorkflowInterpreter initialized');
    }
    async interpret(message) {
        logger_1.Logger.info(`Interpreting: ${message}`);
    }
}
exports.WorkflowInterpreter = WorkflowInterpreter;
//# sourceMappingURL=workflowInterpreter.js.map