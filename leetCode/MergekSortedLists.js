/**
 * Definition for singly-linked list.
 */
 function ListNode(val, next) {
     this.val = (val===undefined ? 0 : val)
     this.next = (next===undefined ? null : next)
 }
/**
 * @param {ListNode[]} lists
 * @return {ListNode}
 */
var mergeKLists = function(lists) {
    let positions = {}
    let smallestHead = null;
    let smallestListIndex = null;
    for(let i=0;i<lists.length;i++){
        let list = lists[i]
        if(list){
            if(!smallestHead){
                smallestHead = list
                smallestListIndex = i
            }else if(smallestHead.val > list.val){
                smallestHead = list
                smallestListIndex = i
            }
        }
        positions[i] = list
    }
    if(!smallestHead) return null
    positions[smallestListIndex] = smallestHead.next
    let head = new ListNode(smallestHead.val)
    let currentHeadPosition = head
    while(true){
        let smallestHead = null;
        let smallestListIndex = null;
        for(let i=0;i<lists.length;i++){
            if(!smallestHead && positions[i]){
                smallestHead = positions[i]
                smallestListIndex = i
            }else if(smallestHead && positions[i] &&  positions[i].val < smallestHead.val){
                smallestHead = positions[i]
                smallestListIndex = i
            }
        }
        
        if(!smallestHead){
            return head
        }else{
            currentHeadPosition.next = new ListNode(smallestHead.val)
            currentHeadPosition = currentHeadPosition.next
            positions[smallestListIndex] = smallestHead.next
        }
    }
};

// let lists = [[1,4,5],[1,3,4],[2,6]]
// let lists = []
// let lists = [[]]
let lists = [[2],[],[-1]]

let nodesList = []
for(let list of lists){
    let head = null
    for(let node of list){
        if(head == null){
            head = new ListNode(node)
        }else{
            let temp = head
            while(temp.next!=null){
                temp = temp.next
            }
            temp.next = new ListNode(node)
        }
    }
    nodesList.push(head)
}

console.log(JSON.stringify(mergeKLists(nodesList), null, 2));
