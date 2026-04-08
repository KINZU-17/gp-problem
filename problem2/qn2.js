/*Question 2 */
//using Array method
//Given an array, check whether it is sorted in non-decreasing order.
const arr = [1, 2, 3, 4, 5]; // Output: true
const arr2 = [1, 3, 2, 4, 5]; // Output: false

function isSorted(arr) {
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < arr[i - 1]) {
            return false; // Return false if current element is less than the previous one
        }
    }
    return true; // Return true if the array is sorted
}

console.log(isSorted(arr)); // Output: true
console.log(isSorted(arr2)); // Output: false

//using for loop
function isSorted(arr) {
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < arr[i - 1]) {
            return false; // Return false if current element is less than the previous one
        }
    }
    return true; // Return true if the array is sorted
}

console.log(isSorted(arr)); // Output: true
console.log(isSorted(arr2)); // Output: false