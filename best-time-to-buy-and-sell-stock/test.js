// Rode com: node best-time-to-buy-and-sell-stock/test.js
const { maxProfit } = require('./index.js');

const increasing = Array.from({ length: 100000 }, (_, i) => i % 10001);
const decreasing = Array.from({ length: 100000 }, (_, i) => 10000 - (i % 10001));

const flatThenDown = [...Array(89999).fill(1), ...Array.from({ length: 10001 }, (_, i) => 10000 - i)];

const cases = [
  { input: [7, 1, 5, 3, 6, 4], expected: 5 },
  { input: [7, 6, 4, 3, 1], expected: 0 },
  { input: [1], expected: 0 },
  { input: [1, 2], expected: 1 },
  { input: [2, 1], expected: 0 },
  { input: [2, 4, 1], expected: 2 },
  { input: [3, 2, 6, 5, 0, 3], expected: 4 },
  { input: [2, 1, 2, 1, 0, 1, 2], expected: 2 },
  { input: [1, 1, 1, 1], expected: 0 },
  { input: [0, 10000], expected: 10000 },
  { input: [5, 9, 1, 3], expected: 4 },
  { input: [9, 2, 8, 1, 6], expected: 6 },
  { input: [3, 8, 1, 7], expected: 6 },
  { input: [9, 9, 0, 4], expected: 4 },
  { input: [5, 8, 9, 1, 6], expected: 5 },
  { input: [7, 3, 5, 4, 1, 0, 3], expected: 3 },
  { input: [9, 9, 6, 2, 3, 6], expected: 4 },
  { input: increasing, expected: 10000, label: 'n = 100000 (sobe e reinicia)' },
  { input: decreasing, expected: 10000, label: 'n = 100000 (desce e reinicia)' },
  { input: flatThenDown, expected: 9999, label: 'n = 100000 (plano e depois desce)' },
];

const TIME_LIMIT_MS = 1000;
const show = (arr) => (arr.length > 20 ? `[${arr.slice(0, 10).join(', ')}, ...] (${arr.length} itens)` : JSON.stringify(arr));

let passed = 0;
cases.forEach(({ input, expected, label }, idx) => {
  const name = `Caso ${idx + 1}${label ? ` (${label})` : ''}`;
  let output;
  let error;
  const start = process.hrtime.bigint();
  try {
    output = maxProfit([...input]);
  } catch (e) {
    error = e;
  }
  const ms = Number(process.hrtime.bigint() - start) / 1e6;

  if (error) {
    console.log(`❌ ${name}: Runtime Error`);
    console.log(`   Input:    ${show(input)}`);
    console.log(`   Erro:     ${error.message}`);
  } else if (output !== expected) {
    console.log(`❌ ${name}: Wrong Answer`);
    console.log(`   Input:    ${show(input)}`);
    console.log(`   Esperado: ${expected}`);
    console.log(`   Saída:    ${output}`);
  } else if (ms > TIME_LIMIT_MS) {
    console.log(`❌ ${name}: Time Limit Exceeded (${ms.toFixed(0)} ms)`);
  } else {
    passed++;
    console.log(`✅ ${name}`);
  }
});

console.log(`\n${passed}/${cases.length} casos passaram`);
