/* Question 1 */
//using Array method
//Find the Largest Element in an Array 
const arr = [3, 5, 7, 2, 8]; // Output: 8

function findLargestElement(arr) {
    if (arr.length === 0) {
        return null; // Return null for an empty array
    }
    return Math.max(...arr);
}

console.log(findLargestElement(arr));

//using for loop
function findLargestElement(arr) {
    if (arr.length === 0) {
        return null; // Return null for an empty array
    }
    let largest = arr[0]; // Initialize largest with the first element
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i]; // Update largest if current element is greater
        }
    }
    return largest;
}

console.log(findLargestElement(arr));