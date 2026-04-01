"use strict";
/**
 * MCP (Model Context Protocol) Support
 * Handles MCP server integration
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.McpServer = void 0;
const logger_1 = require("../logging/logger");
class McpServer {
    constructor() {
        logger_1.Logger.info('McpServer initialized');
    }
    async start() {
        logger_1.Logger.info('MCP server started');
    }
}
exports.McpServer = McpServer;
//# sourceMappingURL=mcpServer.js.map