"use strict";
/**
 * UI Components and Dashboard
 * Visual UI components for the workflow orchestrator
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dashboard = void 0;
const logger_1 = require("../logging/logger");
class Dashboard {
    constructor() {
        logger_1.Logger.info('Dashboard initialized');
    }
    async render() {
        logger_1.Logger.info('Rendering dashboard');
    }
}
exports.Dashboard = Dashboard;
//# sourceMappingURL=dashboard.js.map