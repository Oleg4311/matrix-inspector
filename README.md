# matrix-inspector

Небольшая консольная утилита на Node.js: генерирует матрицу 10×10 со значениями от -100 до 100, выводит её таблицей и анализирует каждую строку. Написана 22 мая 2025 года (по дате коммита), автор: Олег ([Oleg4311](https://github.com/Oleg4311)), full-stack разработчик.

## Что делает

- Помечает звёздочкой строку с самым маленьким числом во всей матрице.
- Для каждой строки выводит наименьшее положительное число (или `N/A`).
- Для каждой строки считает минимальное количество замен, чтобы не было трёх подряд положительных или отрицательных чисел.

Счёт замен: в каждой серии чисел одного знака длины `L` достаточно заменить `⌊L/3⌋` элементов (например, на ноль, который прерывает серию).

## Запуск

Нужен Node.js, сторонних зависимостей нет.

```bash
git clone https://github.com/Oleg4311/matrix-inspector.git
cd matrix-inspector
npm start
```

## Тесты

```bash
npm test
```

Используется встроенный `node:test` (в CI Node.js 22 и 24). Счёт замен сверяется с полным перебором на всех сочетаниях знаков в строках длиной до 7.

## Ограничения

- Размер матрицы и диапазон значений заданы константами в `src/index.js`, аргументов командной строки нет.
- Матрица каждый раз случайная, ввода своих данных нет.
- Если минимум встречается в нескольких строках, помечается только первая.
- Заявленная в `package.json` поддержка Node.js 12 и новее не проверялась на старых версиях.

## Что добавлено позже

В 2026 году с помощью Claude Code: тесты, CI, экспорт функций для тестов, это описание. Алгоритм и вывод не менялись. Исходное состояние отмечено тегом `original`.

## English

A small dependency-free Node.js CLI (May 2025) that generates a random 10×10 matrix, marks the row with the global minimum, prints the smallest positive value per row and the minimum number of replacements needed to avoid three consecutive values of the same sign. Run with `npm start`, test with `npm test`. Tests, CI and this README were added in 2026 with Claude Code; the original state is tagged `original`.
