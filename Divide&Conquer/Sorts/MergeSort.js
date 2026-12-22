function sort(arr, left = 0, right = arr.length - 1) {
    if (right - left <= 0) {
        return;
    }

    let mid = Math.floor((right - left) / 2) + left;

    // Recurse on the ORIGINAL array, not on slices
    sort(arr, left, mid);
    sort(arr, mid + 1, right);

    // Now slice for the merge step only
    let leftArr = arr.slice(left, mid + 1);   // includes mid after mid + 1
    let rightArr = arr.slice(mid + 1, right + 1); // includes right after right +1

    let i = 0, j = 0, k = left;

    while (i < leftArr.length && j < rightArr.length) {
        if (leftArr[i] <= rightArr[j]) {
            arr[k++] = leftArr[i++];
        } else {
            arr[k++] = rightArr[j++];
        }
    }

    while (i < leftArr.length) arr[k++] = leftArr[i++];
    while (j < rightArr.length) arr[k++] = rightArr[j++];
}

let arr = [3, 6, 1, 2, 9, 1, 5, 4, 8, 7];
console.log(arr);
sort(arr);
console.log(arr); // [1, 1, 2, 3, 4, 5, 6, 7, 8, 9]