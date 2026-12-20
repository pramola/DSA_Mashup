function findSum(num) {
    //first place a base case to stop the recursion
    if (num == 1) {
        return 1;
    }
    //some conditions to call further
    //then get their result and return back the result.
    return num + findSum(num - 1);
    /*
        let intermediateResult = findSum(num - 1);
        let finalResult = num + intermediateResult;
        return finalResult;s
    */
};//recursive way

let sum = 0;
for (let i = 5; i >= 0; i--) {
    sum += i;
}//iterative way


function factorial(num) {
    if (num == 1) {
        return 1;
    }
    return num * factorial(num - 1);
}

function fibbonacci(num, arr) {
    if (num == 0) {
        return arr[0] = 0;
    }
    if (num == 1) {
        return arr[1] = 1;
    }

    //memoization technique, impacts massively on performance for larger numbers
    if (arr[num] != undefined) {
        return arr[num];
    }
    arr[num] = fibbonacci(num - 1, arr) + fibbonacci(num - 2, arr);
    return arr[num];
}

console.log(findSum(5));
console.log(sum);
console.log(factorial(5));
let ar = []
let startTime = performance.now();
console.log(fibbonacci(500, ar), ar);
let endTime = performance.now();
console.log(`Time taken: ${endTime - startTime} ms`);

function fun(x) {
    if (x > 0) {
        x -= 1
        fun(x)
        console.log(x + " ");
        x -= 1
        fun(x)
    }
}

// Driver code
let a = 4;
fun(a);

function fun(i) {
    if (i % 2 == 1)
        return (i++);//making it ++i causes infinity
    else
        return fun(fun(i - 1));
}

// Driver code
console.log(fun(200));
