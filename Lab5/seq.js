function seq(...functions) {
  return function next(value) {
    if (typeof value === 'number') {
      return functions.reduceRight(
        (result, currentFunction) => currentFunction(result),
        value
      );
    }

    if (typeof value === 'function') {
      functions.push(value);
      return next;
    }

    throw new TypeError('Передай функцію або число');
  };
}

module.exports = seq;