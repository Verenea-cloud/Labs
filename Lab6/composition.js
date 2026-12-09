function pipe(...functions) {
  if (!functions.every(currentFunction => typeof currentFunction === 'function')) {
    throw new TypeError('Усі аргументи мають бути функціями');
  }

  return function (value) {
    return functions.reduce(
      (result, currentFunction) => currentFunction(result),
      value
    );
  };
}

function compose(...functions) {
  if (!functions.every(currentFunction => typeof currentFunction === 'function')) {
    throw new TypeError('Усі аргументи мають бути функціями');
  }

  const errorListeners = [];

  function composed(value) {
    try {
      return functions.reduceRight(
        (result, currentFunction) => currentFunction(result),
        value
      );
    } catch (error) {
      errorListeners.forEach(listener => listener(error));
      return undefined;
    }
  }

  composed.on = function (event, listener) {
    if (event === 'error') {
      errorListeners.push(listener);
    }

    return composed;
  };

  return composed;
}
module.exports = { pipe, compose };