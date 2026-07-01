
function createBoard(){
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
