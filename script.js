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
    const resetBoard = () => {
        for (let i = 0; i<board.length; i++){
            board[i]="";
        }
    };
    return {getBoard, placeMark, resetBoard};
})();


function Player(name,mark){
    return{name,mark};
}

const GameController =(()=>{
    let player1;
    let player2 ;

    let currentPlayer;
    let gameOver = false;

    const startGame = (name1, name2)=> {
        player1 = Player(name1 || "Player1", "X");
        player2 = Player(name2 || "Player 2", "O");

        currentPlayer = player1;
        gameOver= false;
        Gameboard.resetBoard();
    };

    const switchPlayer = () => {
        currentPlayer=currentPlayer===player1?player2:player1;
    };

    const playRound = (index) => {
        if (gameOver) return;
        const success = Gameboard.placeMark(index, currentPlayer.mark);
        if (!success) return;
        if (checkWinner()){
            DisplayController.showMessage(currentPlayer.name +" wins!");
            gameOver=true;
            return;
        }
        if (checkTie()){
            DisplayController.showMessage("It's a tie!");
            gameOver = true;
            return;
        }
        switchPlayer();
        DisplayController.showMessage(currentPlayer.name + "'s turn");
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
    return{playRound,startGame}
})();

const DisplayController = (() => {

    const boardDiv = document.getElementById("gameboard");
    const message = document.getElementById("message");

    const startBtn = document.getElementById("startBtn");
    const restartBtn = document.getElementById("restartBtn");

    const player1Input = document.getElementById("player1");
    const player2Input = document.getElementById("player2");

    const render = () => {

        boardDiv.innerHTML = "";

        const board = Gameboard.getBoard();

        board.forEach((cell, index) => {

        const square = document.createElement("div");
        square.classList.add("square");

        square.textContent = cell;

        square.addEventListener("click", () => {
            GameController.playRound(index);
            render();
        });

        boardDiv.appendChild(square);

        });

    };

    const showMessage = (text) => {
        message.textContent = text;
    };

    startBtn.addEventListener("click", () => {

        GameController.startGame(
        player1Input.value,
        player2Input.value
        );

        showMessage("Game started!");
        render();

    });

    restartBtn.addEventListener("click", () => {

        GameController.startGame(
        player1Input.value,
        player2Input.value
        );

        showMessage("Game restarted");
        render();

    });

    return { render, showMessage };

})();

DisplayController.render();