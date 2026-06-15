# Grokking Algorithms

Список алгоритмов, структур данных и учебных задач из книги "Грокаем алгоритмы. 2-е изд.".

## Запуск

```bash
yarn install
yarn dev
```

`yarn dev` запускает `src/index.ts` и выводит в консоль список заготовок из `src/algorithms` и `src/examples`.

## Алгоритмы и структуры данных

- [Бинарный поиск](src/algorithms/binary-search.ts)
- [O-большое](src/algorithms/big-o.ts)
- [Массивы](src/algorithms/arrays.ts)
- [Связанные списки](src/algorithms/linked-lists.ts)
- [Сортировка выбором](src/algorithms/selection-sort.ts)
- [Рекурсия](src/algorithms/recursion.ts)
- [Стек](src/algorithms/stack.ts)
- [Стек вызовов](src/algorithms/call-stack.ts)
- [Разделяй и властвуй](src/algorithms/divide-and-conquer.ts)
- [Быстрая сортировка](src/algorithms/quick-sort.ts)
- [Сортировка слиянием](src/algorithms/merge-sort.ts)
- [Хеш-функции](src/algorithms/hash-functions.ts)
- [Хеш-таблицы](src/algorithms/hash-tables.ts)
- [Коллизии в хеш-таблицах](src/algorithms/hash-table-collisions.ts)
- [Графы](src/algorithms/graphs.ts)
- [Поиск в ширину](src/algorithms/breadth-first-search.ts)
- [Поиск кратчайшего пути](src/algorithms/shortest-path-search.ts)
- [Очереди](src/algorithms/queues.ts)
- [Деревья](src/algorithms/trees.ts)
- [Поиск в глубину](src/algorithms/depth-first-search.ts)
- [Бинарные деревья](src/algorithms/binary-trees.ts)
- [Код Хаффмана](src/algorithms/huffman-coding.ts)
- [Сбалансированные деревья](src/algorithms/balanced-trees.ts)
- [АВЛ-деревья](src/algorithms/avl-trees.ts)
- [Повороты деревьев](src/algorithms/tree-rotations.ts)
- [B-деревья](src/algorithms/b-trees.ts)
- [Алгоритм Дейкстры](src/algorithms/dijkstra-algorithm.ts)
- [Жадные алгоритмы](src/algorithms/greedy-algorithms.ts)
- [Приближенные алгоритмы](src/algorithms/approximation-algorithms.ts)
- [Динамическое программирование](src/algorithms/dynamic-programming.ts)
- [Самая длинная общая подстрока](src/algorithms/longest-common-substring.ts)
- [Самая длинная общая подпоследовательность](src/algorithms/longest-common-subsequence.ts)
- [Алгоритм k ближайших соседей](src/algorithms/k-nearest-neighbors.ts)
- [Регрессия](src/algorithms/regression.ts)
- [Выбор признаков](src/algorithms/feature-selection.ts)
- [Машинное обучение](src/algorithms/machine-learning.ts)
- [Линейная регрессия](src/algorithms/linear-regression.ts)
- [Инвертированные индексы](src/algorithms/inverted-indexes.ts)
- [Преобразование Фурье](src/algorithms/fourier-transform.ts)
- [Параллельные алгоритмы](src/algorithms/parallel-algorithms.ts)
- [map/reduce](src/algorithms/map-reduce.ts)
- [Фильтры Блума](src/algorithms/bloom-filters.ts)
- [HyperLogLog](src/algorithms/hyperloglog.ts)
- [Обмен ключами Диффи-Хеллмана](src/algorithms/diffie-hellman-key-exchange.ts)
- [Локально-чувствительное хеширование](src/algorithms/locality-sensitive-hashing.ts)
- [Минимальные кучи](src/algorithms/min-heaps.ts)
- [Приоритетные очереди](src/algorithms/priority-queues.ts)
- [Линейное программирование](src/algorithms/linear-programming.ts)
- [NP-трудные задачи](src/algorithms/np-hard-problems.ts)
- [NP-полные задачи](src/algorithms/np-complete-problems.ts)

## Учебные задачи и примеры

Это не отдельные темы из `src/algorithms`, а задачи и сценарии, на которых в книге показываются алгоритмы.
Они вынесены в `src/examples`.

- [Задача о коммивояжере](src/examples/traveling-salesperson-problem.ts)
- [Исключение дубликатов](src/examples/duplicate-elimination.ts)
- [Кэширование через хеш-таблицу](src/examples/hash-table-cache.ts)
- [Задача составления расписания](src/examples/scheduling-problem.ts)
- [Задача о рюкзаке](src/examples/knapsack-problem.ts)
- [Задача о покрытии множества](src/examples/set-covering-problem.ts)
- [Оптимизация туристического маршрута](src/examples/tour-route-optimization.ts)
- [Рекомендательная система](src/examples/recommendation-system.ts)
- [OCR](src/examples/ocr.ts)
- [Спам-фильтр](src/examples/spam-filter.ts)
- [Прогнозы на биржевых торгах](src/examples/stock-market-predictions.ts)
