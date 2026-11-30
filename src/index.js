const ROWS = 10;
const COLS = 10;
const MIN = -100;
const MAX = 100;

function generateMatrix(r, c, min, max) {
  return Array.from({ length: r }, () =>
    Array.from({ length: c }, () =>
      Math.floor(Math.random() * (max - min + 1)) + min
    )
  );
}

function findMinRow(mat) {
  let min = Infinity, idx = -1;
  mat.forEach((row, i) =>
    row.forEach(v => {
      if (v < min) { min = v; idx = i; }
    })
  );
  return idx;
}

function analyze(row) {
  const pos = row.filter(n => n > 0);
  const minP = pos.length ? Math.min(...pos) : null;

  let changes = 0, sign = 0, len = 0;
  row.forEach(n => {
    const s = n > 0 ? 1 : n < 0 ? -1 : 0;
    if (s && s === sign) {
      len++;
    } else {
      if (sign) changes += Math.floor(len / 3);
      sign = s; len = s ? 1 : 0;
    }
  });
  if (sign) changes += Math.floor(len / 3);

  return { minP, changes };
}

function printTable(mat) {
  const numW = 5;             
  const lineW = 4;            
  const elemW = COLS * numW + (COLS - 1); 
  const minW  = Math.max(4, numW);
  const chgW  = Math.max(7, numW);

  const header = 
    "  " +
    "Line".padStart(lineW) + " | " +
    "Elements".padStart(elemW) + " | " +
    "Min+".padStart(minW) + " | " +
    "Changes".padStart(chgW);

  const totalWidth = header.length;
  const sep = "-".repeat(totalWidth);

  console.log("Сгенерированная матрица 10×10:");
  console.log(sep);
  console.log(header);
  console.log(sep);

  const minRow = findMinRow(mat);

  mat.forEach((row, i) => {
    const { minP, changes } = analyze(row);
    const mark = i === minRow ? "★" : " ";
    const lineStr = i.toString().padStart(lineW);
    const elems = row.map(n => n.toString().padStart(numW)).join(" ");
    const minStr = (minP === null ? "N/A" : minP.toString()).padStart(minW);
    const chgStr = changes.toString().padStart(chgW);

    console.log(
      mark + " " +
      lineStr + " | " +
      elems + " | " +
      minStr + " | " +
      chgStr
    );
  });

  console.log(sep);

  const legend = [
    "Line     — номер строки.",
    "Elements — перечень всех 10 элементов каждого массива.",
    "Min+     — наименьшее положительное (N/A, если нет ни одного положительного).",
    "Changes  — сколько замен необходимо, чтоб не было трёх значений подряд одного знака.",
    "★        — отмечает строку с самым маленьким числом во всей матрице."
  ];

  legend.forEach(text => {
    const content = text.padEnd(totalWidth - 2, " ");
    console.log("|" + content + "|");
  });

  console.log(sep);
}

if (require.main === module) {
  printTable(generateMatrix(ROWS, COLS, MIN, MAX));
}

module.exports = { generateMatrix, findMinRow, analyze, printTable };
