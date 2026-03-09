// Sets

class Sets {
  // The collection will hold the set
  private collection: string[] = [];

  get values(): string[] {
    return this.collection;
  };

  get size(): number {
    return this.collection.length;
  }

  public has(element: string): boolean {
    return (this.collection.indexOf(element) !== -1);
  };

  public add(element: string): boolean {
    if (this.has(element)) {
      return false;
    };
    this.collection.push(element);
    return true;
  };

  public remove(element: string): boolean {
    if (!this.has(element)) {
      return false;
    };
    const index: number = this.collection.indexOf(element);
    this.collection.splice(index, 1);
    return true;
  };
};

const mySet: Sets = new Sets();
mySet.add("Fedora");
mySet.add("Arch");
mySet.add("Cachy");
mySet.add("Ubuntu");
console.log('mySet has Fedora : ' + mySet.has('Fedora'));
mySet.remove("Ubuntu");
console.log("mySet has Ubuntu : " + mySet.has('Ubuntu'));
console.log('The size of mySet : ' + mySet.size);
