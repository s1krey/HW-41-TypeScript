namespace Homework {
  // 1. Primitive types and a typed callback.
  export const age: number = 50;
  export const name: string = 'Max';
  export const toggle: boolean = true;
  export const empty: null = null;
  export const notInitialize: undefined = undefined;
  export const callback: (a: number) => number = a => 100 + a;

  // 2. A value of any type.
  export let anything: any = -20;
  anything = 'Text';
  anything = {};

  // 3. Narrow unknown before assigning it to a string.
  let some: unknown = 'Text';
  export let str: string;
  if (typeof some === 'string') {
    str = some;
  }

  // 5. A readonly tuple.
  export const person: readonly [string, number] = ['Max', 21];

  // 6. Loading state.
  export enum LoadingStatus {
    LOADING = 'LOADING',
    READY = 'READY',
  }

  // 7–8. Union and literal types.
  export let identifier: string | number = 'max';
  identifier = 21;
  export let feature: 'enable' | 'disable' = 'enable';

  // 9. Return types.
  export function showMessage(message: string): void {
    console.log(message);
  }

  export function calc(num1: number, num2: number): number {
    return num1 + num2;
  }

  export function customError(): never {
    throw new Error('Error');
  }

  // 10. Page data with optional details.
  type Page = {
    title: string;
    likes: number;
    accounts: string[];
    status: 'open' | 'close';
    details?: { createAt: Date; updateAt: Date };
  };

  export const page1: Page = {
    title: 'The awesome page',
    likes: 100,
    accounts: ['Max', 'Anton', 'Nikita'],
    status: 'open',
    details: {
      createAt: new Date('2021-01-01'),
      updateAt: new Date('2021-05-01'),
    },
  };

  export const page2: Page = {
    title: 'Python or Js',
    likes: 5,
    accounts: ['Alex'],
    status: 'close',
  };

  export function run(): Record<string, unknown> {
    showMessage(str);
    let errorMessage = '';
    try {
      customError();
    } catch (error) {
      if (error instanceof Error) errorMessage = error.message;
    }

    return {
      primitives: { age, name, toggle, empty, notInitialize: String(notInitialize) },
      callback: callback(20),
      anything,
      narrowedString: str,
      person,
      loadingStatus: LoadingStatus,
      identifier,
      feature,
      sum: calc(3, 5),
      customError: errorMessage,
      pages: [page1, page2],
    };
  }
}

const results = Homework.run();
if (typeof document !== 'undefined') {
  const output = document.getElementById('results');
  if (output) output.textContent = JSON.stringify(results, null, 2);
}
