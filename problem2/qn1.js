/* Question 1 */
//Find the Largest Element in an Array
const arr = [3, 5, 7, 2, 8]; // Output: 8

function findLargestElement(arr) {
    let largest = arr[0]; // Initialize largest with the first element
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }
    return largest;
}