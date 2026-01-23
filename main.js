import { gameboard } from "./modules/gameboard.js";
import { gamecontroller } from "./modules/gamecontroller.js";

const gameStart = function () {

}

const displayController = (function() {
    const boardDiv = document.querySelector(".gameboard");
    const playerTurnDiv = document.querySelector(".current-player");

    const updateScreen = () => {
        boardDiv.content = " ";

        boardDiv.innerHTML = "";

        const board = gameboard.getBoard();
        const activePlayer = gamecontroller.getActivePlayer();
        const winner = gamecontroller.getWinner();


        if (winner){
            playerTurnDiv.textContent = `${winner.name} Wins!!`
        } else if (!winner && !board.flat().includes(" ")){
            playerTurnDiv.textContent = "It's a Tie!"
        } else {
            playerTurnDiv.textContent = `${activePlayer.name}'s turn`
        }   
        

        board.forEach((row, rowIndex) => {
            row.forEach((cell, colIndex) => {
                const tileButton = document.createElement("button");
                tileButton.classList.add("gametile");
                tileButton.textContent = cell;

                tileButton.dataset.row = rowIndex;
                tileButton.dataset.column = colIndex;

                tileButton.addEventListener("click", clickHandlerBoard);

                boardDiv.appendChild(tileButton);
            })
        })
    }

    function clickHandlerBoard(ele){
        const selectedRow = ele.target.dataset.row;
        const selectedColumn = ele.target.dataset.column;
        const targetBtn = ele.target;

        const result = gamecontroller.playRound(selectedRow, selectedColumn);

        if (result === "taken" || result === "game-over"){
            targetBtn.classList.add("invalid");

            setTimeout(() => {
                targetBtn.classList.remove("invalid")
            }, 300);
        } else {
            updateScreen();
        }

        
    } 

    const newGameBtn = document.querySelector(".buttons button");

    newGameBtn.addEventListener("click", () => {
        gamecontroller.resetGame();
        displayController.updateScreen();
    })

    updateScreen();

    return { updateScreen };
})();

gameStart();