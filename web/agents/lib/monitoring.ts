/**
 * Monitoring and Cost Tracking
 * 
 * Tracks agent performance, token usage, costs, and errors
 * for monitoring and optimization purposes.
 */

import { CostTracking, AgentResult } from './types';
import { calculateCost } from './model-selector';

/**
 * Cost tracking storage
 * In production, this would be stored in a database
 */
const costTracking: CostTracking[] = [];

/**
 * Performance metrics
 */
interface PerformanceMetrics {
  agentName: string;
  totalExecutions: number;
  totalTokens: number;
  totalCost: number;
  averageDuration: number;
  errorCount: number;
  successRate: number;
}

const metrics: Map<string, PerformanceMetrics> = new Map();

/**
 * Tracks cost for an agent execution
 * 
 * @param agentName - Name of the agent
 * @param model - Model used
 * @param inputTokens - Input tokens used
 * @param outputTokens - Output tokens used
 */
export function trackCost(
  agentName: string,
  model: string,
  inputTokens: number,
  outputTokens: number = 0
): void {
  const cost = calculateCost(model, inputTokens, outputTokens);
  
  const tracking: CostTracking = {
    agentName,
    tokensUsed: inputTokens + outputTokens,
    cost,
    model,
    timestamp: new Date(),
  };

  costTracking.push(tracking);

  // Update metrics
  updateMetrics(agentName, {
    tokensUsed: tracking.tokensUsed,
    cost,
    success: true,
    duration: 0, // Will be updated separately
  });

  console.log(`Cost tracked: ${agentName} - $${cost.toFixed(6)} (${tracking.tokensUsed} tokens)`);
}

/**
 * Updates performance metrics for an agent
 */
function updateMetrics(
  agentName: string,
  data: {
    tokensUsed: number;
    cost: number;
    success: boolean;
    duration: number;
  }
): void {
  let metric = metrics.get(agentName);
  
  if (!metric) {
    metric = {
      agentName,
      totalExecutions: 0,
      totalTokens: 0,
      totalCost: 0,
      averageDuration: 0,
      errorCount: 0,
      successRate: 0,
    };
    metrics.set(agentName, metric);
  }

  metric.totalExecutions++;
  metric.totalTokens += data.tokensUsed;
  metric.totalCost += data.cost;
  
  // Update average duration
  metric.averageDuration = 
    (metric.averageDuration * (metric.totalExecutions - 1) + data.duration) /
    metric.totalExecutions;

  if (!data.success) {
    metric.errorCount++;
  }

  metric.successRate = 
    ((metric.totalExecutions - metric.errorCount) / metric.totalExecutions) * 100;
}

/**
 * Tracks agent execution result
 */
export function trackExecution(
  agentName: string,
  result: AgentResult,
  duration: number
): void {
  updateMetrics(agentName, {
    tokensUsed: result.tokensUsed || 0,
    cost: result.cost || 0,
    success: result.success,
    duration,
  });
}

/**
 * Gets cost tracking for a time period
 * 
 * @param startDate - Start date
 * @param endDate - End date (default: now)
 * @returns Array of cost tracking entries
 */
export function getCostTracking(
  startDate?: Date,
  endDate?: Date
): CostTracking[] {
  if (!startDate && !endDate) {
    return [...costTracking];
  }

  const start = startDate?.getTime() || 0;
  const end = endDate?.getTime() || Date.now();

  return costTracking.filter(
    entry => entry.timestamp.getTime() >= start && entry.timestamp.getTime() <= end
  );
}

/**
 * Gets total cost for a time period
 * 
 * @param startDate - Start date
 * @param endDate - End date (default: now)
 * @returns Total cost in USD
 */
export function getTotalCost(
  startDate?: Date,
  endDate?: Date
): number {
  const tracking = getCostTracking(startDate, endDate);
  return tracking.reduce((sum, entry) => sum + entry.cost, 0);
}

/**
 * Gets performance metrics for an agent
 * 
 * @param agentName - Name of the agent
 * @returns Performance metrics or null
 */
export function getMetrics(agentName: string): PerformanceMetrics | null {
  return metrics.get(agentName) || null;
}

/**
 * Gets all performance metrics
 */
export function getAllMetrics(): PerformanceMetrics[] {
  return Array.from(metrics.values());
}

/**
 * Gets daily cost summary
 */
export function getDailyCostSummary(): {
  date: string;
  totalCost: number;
  totalTokens: number;
  agentBreakdown: Record<string, number>;
}[] {
  const dailyMap = new Map<string, {
    totalCost: number;
    totalTokens: number;
    agentBreakdown: Record<string, number>;
  }>();

  costTracking.forEach(entry => {
    const date = entry.timestamp.toISOString().split('T')[0];
    
    if (!dailyMap.has(date)) {
      dailyMap.set(date, {
        totalCost: 0,
        totalTokens: 0,
        agentBreakdown: {},
      });
    }

    const day = dailyMap.get(date)!;
    day.totalCost += entry.cost;
    day.totalTokens += entry.tokensUsed;
    day.agentBreakdown[entry.agentName] = 
      (day.agentBreakdown[entry.agentName] || 0) + entry.cost;
  });

  return Array.from(dailyMap.entries()).map(([date, data]) => ({
    date,
    ...data,
  }));
}

/**
 * Resets all tracking data
 * Useful for testing
 */
export function resetTracking(): void {
  costTracking.length = 0;
  metrics.clear();
}

/**
 * Exports tracking data as JSON
 */
export function exportTrackingData(): string {
  return JSON.stringify({
    costTracking,
    metrics: Array.from(metrics.entries()).map(([name, metric]) => ({
      ...metric,
      agentName: name, // Overwrite agentName from metric with the key name
    })),
  }, null, 2);
}

