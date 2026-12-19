class Stack {

    constructor() {
        this.arr = [];
        this.top = -1;
    }
    push(val) {
        this.arr.push(val);
        this.top++;
        this.length = this.top + 1;
        return this.arr[this.top];
    }
    pop() {
        if (this.top === -1) {
            console.log('Stack Underflow');
            return null;
        }
        let topEle = this.arr[this.top];
        this.top--;
        this.arr.length = this.top + 1;
        this.length = this.arr.length;
        return topEle;
    }
    toString() {
        return this.arr.join();
    }
}

console.log('Pushing in the stack');
let st = new Stack();
for (let i = 0; i < 9; i++) {
    st.push(i);
}
console.log(st.toString());
while (st.length) {
    console.log(st.pop());
}
console.log(st.pop());
console.log('EOP');