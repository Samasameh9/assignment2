function findKthPositive(arr, k) {
  let current = 1;
  let newarr = [];
  for (let i = 0; i < arr.length; i++) {
    while (current < arr[i]) {
      newarr.push(current);
      current++;
    }
    current++;
  }
   while (newarr.length < k) {
    newarr.push(current);
    current++;
  }
   return newarr[k - 1];
}
console.log(findKthPositive([1,2,3,4], 2));
