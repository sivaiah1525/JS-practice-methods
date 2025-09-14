function getRotateValues(arr, k) {
    let n = arr.length;
    k = k % n; // in case k > length
    return arr.slice(k).concat(arr.slice(0, k));
}

// Example usage:
let arr = [1,2,3,4,5,6,7,8,9];
console.log(getRotateValues(arr, 3)); // [4,5,6,7,8,9,1,2,3]
