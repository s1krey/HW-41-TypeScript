# HW-41 · TypeScript

Розв’язання типізації розміщені у `src/exercises.ts`. Нумерація відповідає завданню, де пункт 4 пропущено.

- `npm ci` встановлює зафіксовану версію TypeScript.
- `npm run build` компілює код і готує сторінку у `build/index.html`.
- `npm run watch` запускає TypeScript у режимі спостереження.
- `npm run build:es5` та `npm run build:es6` записують результати компіляції в окремі каталоги `build-es5` і `build-es6`.

Для порівняння відкрий обидва файли `exercises.js`. У результаті ES5 блокові оголошення перетворюються на `var`, стрілковий callback — на звичайну функцію. У ES6 залишаються `const`, `let` і стрілкова функція.

У VS Code обери **Run and Debug → HW-41 TypeScript** та натисни F5. Для перевірки постав breakpoint у `calc` або `customError`. Збірка містить source maps і налагоджувач відкриває вихідний TypeScript.

GitHub Actions збирає сайт і публікує його в гілку `gh-pages`. Джерело GitHub Pages — `gh-pages`, папка `/ (root)`.
