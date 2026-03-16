const Gameboard = (()=>{
    const board = ["","","","","","","","",""];
    const getBoard = () => board;
    const placeMark = (index,mark) => {
        if (board[index]===""){
            board[index]=mark;
            return TextTrackCue;
        }
        return false;
    }
    const resertBoard = () => {
        for (let i = 0; i<board.length; i++){
            board[i]="";
        }
    };
    return {getBoard, placeMark, resertBoard};
})();


function Player(name,mark){
    return{name,mark};
}

const GameController =(()=>{
    const player1 = Player("Player 1","X");
    const player2 = Player("Player 2","O");

    let currentPlayer = player1;

    const switchPlayer = () => {
        currentPlayer=currentPlayer===player1?player2:player1;
    };

    const playRound = (index) => {
        const success = Gameboard.placeMark(index, currentPlayer.mark);
        if (!success) return;
        if (checkWinner()){
            console.log(currentPlayer.name+" wins!");
            return;
        }
        if (checkTie()){
            console.log("It's a tie!");
            return;
        }
        switchPlayer();
    };

    const checkWinner = () => {
        const b = Gameboard.getBoard();
        const winningCombos = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6] 
        ];

        return winningCombos.some(combo => {
            return combo.every(i=>b[i]===currentPlayer.mark);
        });
    };

    const checkTie = () => {
        return Gameboard.getBoard().every(cell =>cell!=="");
    };
    return{playRound}
})();

GameController.playRound(0);
GameController.playRound(3);
GameController.playRound(1);
GameController.playRound(4);
GameController.playRound(2);