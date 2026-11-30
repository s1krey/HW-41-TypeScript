"use strict";
var Homework;
(function (Homework) {
    // 1. Primitive types and a typed callback.
    Homework.age = 50;
    Homework.name = 'Max';
    Homework.toggle = true;
    Homework.empty = null;
    Homework.notInitialize = undefined;
    Homework.callback = a => 100 + a;
    // 2. A value of any type.
    Homework.anything = -20;
    Homework.anything = 'Text';
    Homework.anything = {};
    // 3. Narrow unknown before assigning it to a string.
    let some = 'Text';
    if (typeof some === 'string') {
        Homework.str = some;
    }
    // 5. A readonly tuple.
    Homework.person = ['Max', 21];
    // 6. Loading state.
    let LoadingStatus;
    (function (LoadingStatus) {
        LoadingStatus["LOADING"] = "LOADING";
        LoadingStatus["READY"] = "READY";
    })(LoadingStatus = Homework.LoadingStatus || (Homework.LoadingStatus = {}));
    // 7–8. Union and literal types.
    Homework.identifier = 'max';
    Homework.identifier = 21;
    Homework.feature = 'enable';
    // 9. Return types.
    function showMessage(message) {
        console.log(message);
    }
    Homework.showMessage = showMessage;
    function calc(num1, num2) {
        return num1 + num2;
    }
    Homework.calc = calc;
    function customError() {
        throw new Error('Error');
    }
    Homework.customError = customError;
    Homework.page1 = {
        title: 'The awesome page',
        likes: 100,
        accounts: ['Max', 'Anton', 'Nikita'],
        status: 'open',
        details: {
            createAt: new Date('2021-01-01'),
            updateAt: new Date('2021-05-01'),
        },
    };
    Homework.page2 = {
        title: 'Python or Js',
        likes: 5,
        accounts: ['Alex'],
        status: 'close',
    };
    function run() {
        showMessage(Homework.str);
        let errorMessage = '';
        try {
            customError();
        }
        catch (error) {
            if (error instanceof Error)
                errorMessage = error.message;
        }
        return {
            primitives: { age: Homework.age, name: Homework.name, toggle: Homework.toggle, empty: Homework.empty, notInitialize: String(Homework.notInitialize) },
            callback: Homework.callback(20),
            anything: Homework.anything,
            narrowedString: Homework.str,
            person: Homework.person,
            loadingStatus: LoadingStatus,
            identifier: Homework.identifier,
            feature: Homework.feature,
            sum: calc(3, 5),
            customError: errorMessage,
            pages: [Homework.page1, Homework.page2],
        };
    }
    Homework.run = run;
})(Homework || (Homework = {}));
const results = Homework.run();
if (typeof document !== 'undefined') {
    const output = document.getElementById('results');
    if (output)
        output.textContent = JSON.stringify(results, null, 2);
}
//# sourceMappingURL=exercises.js.map