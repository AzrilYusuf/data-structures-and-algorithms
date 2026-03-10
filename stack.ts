// Stacks
// functions: push, pop, peek, length

// The Stack
let letters: string[] = [];
const word: string = "car";
let reversedWord: string = "";

// Put letters of word into stack
for (let i: number = 0; i < word.length; i++) {
  letters.push(word[i]);
};

// console.log('This is the stack : ' + letters);
// console.log('Popped off : ' + letters.pop());
// console.log('This is the stack : ' + letters);

// Pop off the stack in reverse order
for (let i: number = 0; i < word.length; i++) {
  reversedWord += letters.pop();
};

// console.log('This is the real word : ' + word);
// console.log('This is the reversed word : ' + reversedWord);

// Class Stack
class Stack {
  private count: number = 0;
  private storage: string[] = [];

  get values(): string[] {
    return this.storage;
  };

  get size(): number {
    return this.count;
  };

  // Add value at the last of the stack
  public push(value: string): void {
    this.storage[this.count] = value;
    this.count++;
  };

  // Pop off and delete value at the last of the stack
  public pop(): string | undefined {
    if (this.count === 0) {
      return undefined;
    };

    this.count--;
    const result: string = this.storage[this.count];
    delete this.storage[this.count];
    return result;
  };

  // Retruns the value at the last of the stack without deleting
  public peek(): string {
    return this.storage[this.count - 1];
  };
};

const myStack: Stack = new Stack();

myStack.push("Fedora");
myStack.push("Arch");
myStack.push("Cachy");
console.log("Initialised Size : " + myStack.size);
console.log("Peek : " + myStack.peek());
console.log("Values of myStack : " + myStack.values);
console.log("Pop : " + myStack.pop());
console.log("Popped Size : " + myStack.size);
console.log("Peek : " + myStack.peek());
