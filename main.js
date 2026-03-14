import { LinkedList } from './linkedlist.js'

const list = new LinkedList();
list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());
console.log(list.insertAt(0, 'fish', 'elephant', 'rabbit'));
console.log(list.toString());