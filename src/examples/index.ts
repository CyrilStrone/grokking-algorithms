import type { AlgorithmExample } from '../algorithm.js';

import { duplicateElimination } from './duplicate-elimination.js';
import { hashTableCache } from './hash-table-cache.js';
import { knapsackProblem } from './knapsack-problem.js';
import { ocr } from './ocr.js';
import { recommendationSystem } from './recommendation-system.js';
import { schedulingProblem } from './scheduling-problem.js';
import { setCoveringProblem } from './set-covering-problem.js';
import { spamFilter } from './spam-filter.js';
import { stockMarketPredictions } from './stock-market-predictions.js';
import { tourRouteOptimization } from './tour-route-optimization.js';
import { travelingSalespersonProblem } from './traveling-salesperson-problem.js';

export const examples: AlgorithmExample[] = [
  travelingSalespersonProblem,
  duplicateElimination,
  hashTableCache,
  schedulingProblem,
  knapsackProblem,
  setCoveringProblem,
  tourRouteOptimization,
  recommendationSystem,
  ocr,
  spamFilter,
  stockMarketPredictions,
];
