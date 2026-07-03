class knight{
    constructor (node, firstNode, secondNode){
        this.node = node;
        this.firstNode= firstNode;
        this.secondNode = secondNode;

    }
}

class knightMovement{
    constructor(){
        this.vertex = null;

    }

    createBoard(){
    //Create a Chess Board 
        let Board = [];
        for (let i =0; i < 8; i++){
            let row = new Array()
            for (let j = 0; j < 8; j++){
                let inner = new Array(j,i)
                row.push(inner)
        }
        Board.push(row)
    }
    return Board

}

getknightmoves(row, col){
    const offsets = [
        [2,1],[2,-1],[-2,1], [-2,-1],
        [1,2],[1,-2], [-1,2],[-1,-2]
    ];
    return offsets
        .map(([dr,cr ]) => [row+dr, col + cr])
        .filter(([row, c]) => r >= 0 && r < 8 && c >= 0 && c < 8);

}

}





