function getknightmoves(row, col){
    //checks the next node for the knights 8 position movement//
    const offsets = [
        [2,1],[2,-1],[-2,1], [-2,-1],
        [1,2],[1,-2], [-1,2],[-1,-2]
    ];
    let nextNode = offsets.map(([dr,dc ]) => [row+dr, col + dc])  
    let validNode = []
    for (const items of nextNode){
         if ((items[0] < 0) || (items [0] > 7) || (items[1] <0) || (items[1]> 7)){
               continue
            }
            else{
                validNode.push(items)
            }
        }
        return validNode

}

function checkValidPosition(pos){
    //to check if position is an array 
   if(Array.isArray(pos) && pos.length === 2){
    return pos
   }
   return `${pos} is not a valid array`
}


