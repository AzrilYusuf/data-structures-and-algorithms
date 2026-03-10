// Sets
// ES6 has Set by default but there's no union, intersection, difference, subset methods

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

  // In the ES6 set, it is delete instead of remove
  public remove(element: string): boolean {
    if (!this.has(element)) {
      return false;
    };
    const index: number = this.collection.indexOf(element);
    this.collection.splice(index, 1);
    return true;
  };

  // This method will return the union of two sets as a new set
  public union(otherSet: Sets): Sets {
    const unionSet: Sets = new Sets();
    const firstSet: string[] = this.values;
    const secondSet: string[] = otherSet.values;

    firstSet.forEach((e: string): void => {
      unionSet.add(e);
    });

    secondSet.forEach((e: string): void => {
      unionSet.add(e);
    });

    return unionSet;
  };

  // This method will return the intersection of two sets as a new set
  public intersection(otherSet: Sets): Sets {
    const intersectionSet: Sets = new Sets();
    const firstset: string[] = this.values;

    firstset.forEach((e: string): void => {
      if (otherSet.has(e)) {
        intersectionSet.add(e);
      };
    });
    return intersectionSet;
  };

  // This method will return the difference of two sets as a new set
  public difference(otherSet: Sets): Sets {
    const differenceSet: Sets = new Sets();
    const firstSet: string[] = this.values;

    firstSet.forEach((e: string): void => {
      if (!otherSet.has(e)) {
        differenceSet.add(e);
      };
    });
    return differenceSet;
  };

  // This method will test if the set is a subset of a different set
  public subset(otherSet: Sets): boolean {
    const firstSet: string[] = this.values;

    return firstSet.every((value: string): boolean => {
      return otherSet.has(value);
    });
  };
};

// const mySet: Sets = new Sets();
// mySet.add("Fedora");
// mySet.add("Arch");
// mySet.add("Cachy");
// mySet.add("Ubuntu");
// console.log('The values of mySet : ' + mySet.values);
// console.log('mySet has Fedora : ' + mySet.has('Fedora'));
// mySet.remove("Ubuntu");
// console.log("mySet has Ubuntu : " + mySet.has('Ubuntu'));
// console.log('The size of mySet : ' + mySet.size);
// console.log('The values of mySet : ' + mySet.values);

const setA: Sets = new Sets();
const setB: Sets = new Sets();
setA.add("a");
setA.add("b");
setB.add("a");
setB.add("b");
setB.add("c");
console.log("Intersection : " + setA.intersection(setB).values);
console.log("difference : " + setB.difference(setA).values);
console.log("Union : " + setA.union(setB).values);
console.log("Subset : " + setA.subset(setB));
