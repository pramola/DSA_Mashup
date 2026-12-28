//this is for the simple mathematical possibilities where we think in terms of the bitwise
//0000 0000 and then solving problems according to it, so to achieve results faster

//even and odd
let digit = prompt('Enter any digit');

let first = digit % 2 == 0 ? 'Even' : 'Odd';

let secondWay = digit & 1 ? 'Odd' : 'Even';
//any digit if odd will have rightmost bit 1 thus if multiplied by 1 i.e. 0000 0001 will give 1