// Using iteration:
function fibs(n) {
    let array = [0, 1];
    for(let i = 2; i <= n ; i++) {
        array.push(array[i-2] + array[i-1])
    }
    return array;
}

// Recursive solution:
function fibsRec(n) {
    console.log("This was printed recursively");

    if (n < 2) {
        return [0, 1];
    } else {
        const fibsArray = fibsRec(n - 1);
        fibsArray.push(fibsArray[fibsArray.length - 1] + fibsArray[fibsArray.length - 2]);
        return fibsArray;
    }
}
