function getKnightMoves(row, col){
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


function knightMoves(start, end){
    //determine the moves, create a queue and a set for nodes viisted 
    if ((!checkValidPosition(start)) || (!checkValidPosition(end))) return "Not a valid array"
    
    let queue = [];
    let visited = new Set ()

    queue.push([start, [start]])
    visited.add(start.join(","));
    while (queue.length > 0){
        let item =queue.shift();
        let current = item[0];
        let path = item[1];
        if (current[0] === end[0] && current[1] === end[1]){
            return path 
        }
        let moves = getKnightMoves(current[0], current[1])
        for (let move of moves){
            let key = move.join(",");
            if (!visited.has(key)){
                visited.add(key);
                let newPath = [...path, move];
                queue.push([move, newPath])
            }
        }
    }
    return null 
}
function knightPathOut(start, end){
    const path = knightMoves(start, end);
    if (!path){
        console.log("No Path Found");
        return
    }
    console.log(`You made it in ${path.length - 1} moves! Below is the valid path:`)
    for (const step of path){
        console.log(step)
    }
        

}



knightPathOut([0,0], [1,2])
knightPathOut([3,3], [3,3])
knightPathOut([0,0], [7,7])
knightPathOut([3,3], [4,5])