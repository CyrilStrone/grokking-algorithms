import type { AlgorithmExample } from '../algorithm.js';

import { approximationAlgorithms } from './approximation-algorithms.js';
import { arrays } from './arrays.js';
import { avlTrees } from './avl-trees.js';
import { bTrees } from './b-trees.js';
import { balancedTrees } from './balanced-trees.js';
import { bigO } from './big-o.js';
import { binarySearch } from './binary-search.js';
import { binaryTrees } from './binary-trees.js';
import { bloomFilters } from './bloom-filters.js';
import { breadthFirstSearch } from './breadth-first-search.js';
import { callStack } from './call-stack.js';
import { depthFirstSearch } from './depth-first-search.js';
import { diffieHellmanKeyExchange } from './diffie-hellman-key-exchange.js';
import { dijkstraAlgorithm } from './dijkstra-algorithm.js';
import { divideAndConquer } from './divide-and-conquer.js';
import { dynamicProgramming } from './dynamic-programming.js';
import { featureSelection } from './feature-selection.js';
import { fourierTransform } from './fourier-transform.js';
import { graphs } from './graphs.js';
import { greedyAlgorithms } from './greedy-algorithms.js';
import { hashFunctions } from './hash-functions.js';
import { hashTableCollisions } from './hash-table-collisions.js';
import { hashTables } from './hash-tables.js';
import { huffmanCoding } from './huffman-coding.js';
import { hyperloglog } from './hyperloglog.js';
import { invertedIndexes } from './inverted-indexes.js';
import { kNearestNeighbors } from './k-nearest-neighbors.js';
import { linearProgramming } from './linear-programming.js';
import { linearRegression } from './linear-regression.js';
import { linkedLists } from './linked-lists.js';
import { localitySensitiveHashing } from './locality-sensitive-hashing.js';
import { longestCommonSubsequence } from './longest-common-subsequence.js';
import { longestCommonSubstring } from './longest-common-substring.js';
import { machineLearning } from './machine-learning.js';
import { mapReduce } from './map-reduce.js';
import { mergeSort } from './merge-sort.js';
import { minHeaps } from './min-heaps.js';
import { npCompleteProblems } from './np-complete-problems.js';
import { npHardProblems } from './np-hard-problems.js';
import { parallelAlgorithms } from './parallel-algorithms.js';
import { priorityQueues } from './priority-queues.js';
import { queues } from './queues.js';
import { quickSort } from './quick-sort.js';
import { recursion } from './recursion.js';
import { regression } from './regression.js';
import { selectionSort } from './selection-sort.js';
import { shortestPathSearch } from './shortest-path-search.js';
import { stack } from './stack.js';
import { treeRotations } from './tree-rotations.js';
import { trees } from './trees.js';

export const algorithms: AlgorithmExample[] = [
  binarySearch,
  bigO,
  arrays,
  linkedLists,
  selectionSort,
  recursion,
  stack,
  callStack,
  divideAndConquer,
  quickSort,
  mergeSort,
  hashFunctions,
  hashTables,
  hashTableCollisions,
  graphs,
  breadthFirstSearch,
  shortestPathSearch,
  queues,
  trees,
  depthFirstSearch,
  binaryTrees,
  huffmanCoding,
  balancedTrees,
  avlTrees,
  treeRotations,
  bTrees,
  dijkstraAlgorithm,
  greedyAlgorithms,
  approximationAlgorithms,
  dynamicProgramming,
  longestCommonSubstring,
  longestCommonSubsequence,
  kNearestNeighbors,
  regression,
  featureSelection,
  machineLearning,
  linearRegression,
  invertedIndexes,
  fourierTransform,
  parallelAlgorithms,
  mapReduce,
  bloomFilters,
  hyperloglog,
  diffieHellmanKeyExchange,
  localitySensitiveHashing,
  minHeaps,
  priorityQueues,
  linearProgramming,
  npHardProblems,
  npCompleteProblems,
];
