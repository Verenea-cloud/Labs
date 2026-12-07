function array() {
  const elements = [];

  function arr(index) {
    return elements[index];
  }

  arr.push = function (value) {
    return elements.push(value);
  };

  arr.pop = function () {
    return elements.pop();
  };

  return arr;
}

module.exports = array;
