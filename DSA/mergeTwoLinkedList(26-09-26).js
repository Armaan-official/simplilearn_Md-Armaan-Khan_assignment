class Node { 
    constructor(value) { 
        this.value = value; 
        this.next = null; 
    } 
}  
function mergeSortedLists(l1, l2) { 
    let dummyHead = new Node(0); 
    let current = dummyHead; 
 
    while (l1 !== null && l2 !== null) { 
        if (l1.value < l2.value) { 
            current.next = l1; 
            l1 = l1.next; 
        } else { 
            current.next = l2; 
            l2 = l2.next; 
        } 
        current = current.next; 
    } 
 
    current.next = l1 === null ? l2 : l1; 
 
    return dummyHead.next; 
} 

function arrayToLinkedLIst(arr) {
    let head = new Node(0);
    let curr = head;
    for (let n of arr) {
        curr.next = new Node(n);
        curr = curr.next;
    }
    return head.next;
}

function printList(head) {
    let res = ''
    while (head !== null) {
        res += head.value + ' -> '
        head = head.next;
    }
    console.log(res); 
}

let list1 = arrayToLinkedLIst([1, 2, 3]);
let list2 = arrayToLinkedLIst([4, 5, 6]);
let merge = mergeSortedLists(list1, list2);

printList(merge);

