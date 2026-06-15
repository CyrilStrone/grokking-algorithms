import { algorithms } from './algorithms/index.js';
import { examples } from './examples/index.js';

const printGroup = (title: string, items: typeof algorithms) => {
  console.log(title);
  console.log(`Всего заготовок: ${items.length}`);
  console.log('');

  for (const [index, item] of items.entries()) {
    console.log(`${index + 1}. ${item.name}: ${item.run()}`);
  }

  console.log('');
};

console.log('Grokking Algorithms');
console.log('');

printGroup('Алгоритмы и структуры данных', algorithms);
printGroup('Учебные задачи и примеры', examples);
