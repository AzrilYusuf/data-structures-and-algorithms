// Queues

class Queue {
  private collection: string[] = [];

  get size(): number {
    return this.collection.length;
  };

  get isEmpty(): boolean {
    return (this.collection.length === 0);
  };

  public print(): void {
    console.log(this.collection);
  };

  // This method adds new element at the end of the queue
  public enqueue(element: string): void {
    this.collection.push(element);
  };

  // This method pulls off and also remove the first element of the queue
  public dequeue(): string | undefined {
    return this.collection.shift();
  };

  // This method only returns the first element of the queue without removing
  public front(): string | undefined {
    return this.collection[0];
  };
};

const myQueue: Queue = new Queue();
myQueue.enqueue("a");
myQueue.enqueue("b");
myQueue.enqueue("c");
myQueue.print();
console.log("Dequeue the queue : " + myQueue.dequeue());
console.log("Return the first queue : " + myQueue.front());
myQueue.print();
console.log("is empty? " + myQueue.isEmpty);
