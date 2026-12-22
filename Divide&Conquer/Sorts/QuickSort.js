//this is sorting which can be called as pivot sort

//three way partitioning sort - Dutch National Flag quicksort
function quicklySort(master) {
    if (master.length <= 1) {
        return master;
    }
    //take the element and find smaller than it
    let pivotIndex = Math.floor(master.length / 2);
    let pivot = master[pivotIndex];
    let newArr = new Array(master.length);
    let leftArr = [], rightArr = [], equals = [];
    master.map(ele => {
        if (ele < pivot) {
            leftArr.push(ele);
        } else if (ele > pivot) {
            rightArr.push(ele);
        } else {
            equals.push(ele);
        }
    });

    quicklySort(leftArr);
    quicklySort(rightArr);

    let masterIndex = 0;
    for (let i = 0; i < leftArr.length; i++) {
        master[masterIndex++] = leftArr[i];
    }
    for (let i = 0; i < equals.length; i++) {
        master[masterIndex++] = equals[i];
    }
    for (let i = 0; i < rightArr.length; i++) {
        master[masterIndex++] = rightArr[i];
    }

}

//inPlaceSort
function inplaceQuick(masterArr, left = 0, right = masterArr.length - 1) {
    if (right <= left) {
        return;
    }
    let half = left + Math.floor((right - left) / 2);
    let pivot = masterArr[half];
    masterArr[half] = masterArr[right];
    masterArr[right] = pivot;

    let pivotIndex = left;
    for (let i = left; i < right; i++) {
        if (masterArr[i] < pivot) {
            let temp = masterArr[pivotIndex];
            masterArr[pivotIndex++] = masterArr[i];
            masterArr[i] = temp;
        }
    }
    masterArr[right] = masterArr[pivotIndex];
    masterArr[pivotIndex] = pivot;


    inplaceQuick(masterArr, left, pivotIndex - 1);//exclude the pivotIndex
    inplaceQuick(masterArr, pivotIndex + 1, right);


}

let arr = [3, 6, 1, 2, 9, 1, 5, 4, 8, 7];
console.log(arr);
inplaceQuick(arr);
console.log(arr); // [1, 1, 2, 3, 4, 5, 6, 7, 8, 9]