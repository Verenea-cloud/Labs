function isType(value, Type) {
  if (Type === Array) {
    return Array.isArray(value);
  }

  if (Type === Object) {
    return value !== null && typeof value === 'object';
  }

  return typeof value === Type.name.toLowerCase() || value instanceof Type;
}

function contract(fn, ...types) {
  const argumentTypes = types.slice(0, -1);
  const resultType = types[types.length - 1];

  return function (...args) {
    if (args.length !== argumentTypes.length) {
      throw new TypeError(`Expected ${argumentTypes.length} arguments`);
    }

    args.forEach((value, index) => {
      if (!isType(value, argumentTypes[index])) {
        throw new TypeError(`Argument ${index + 1} must be ${argumentTypes[index].name}`);
      }
    });

    const result = fn(...args);

    if (!isType(result, resultType)) {
      throw new TypeError(`Result must be ${resultType.name}`);
    }

    return result;
  };
}

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
console.log(addNumbers(2, 3)); // 5

const concat = (a, b) => a + b;
const concatStrings = contract(concat, String, String, String);
console.log(concatStrings('Hello ', 'world!')); // Hello world!

try {
  addNumbers(2, '3');
} catch (error) {
  console.log(error instanceof TypeError); // true
}