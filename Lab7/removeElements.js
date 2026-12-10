function removeElements(array, ...items) {
  const remainingItems = array.filter(item => !items.includes(item));
  array.splice(0, array.length, ...remainingItems);
  return array;
}

const numbers = [1, 2, 3, 4, 5, 6, 7];
removeElements(numbers, 5, 1, 6);
console.log(numbers); // [2, 3, 4, 7]

const cities = ['Kiev', 'Beijing', 'Lima', 'Saratov'];
removeElements(cities, 'Lima', 'Berlin', 'Kiev');
console.log(cities); // ['Beijing', 'Saratov']