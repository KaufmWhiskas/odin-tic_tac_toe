import { gameboard } from "./modules/gameboard.js";
import { gamecontroller } from "./modules/gamecontroller.js";

const gameStart = function () {

}

// For testing in console
window.gameboard = gameboard;
window.gamecontroller = gamecontroller;

const displayController = (function() {
    const boardDiv = document.querySelector(".gameboard");
    const playerTurnDiv = document.querySelector(".current-player");

    const updateScreen = () => {
        boardDiv.content = " ";

        boardDiv.innerHTML = "";

        const board = gameboard.getBoard();
        const activePlayer = gamecontroller.getActivePlayer();

        playerTurnDiv.textContent = `${activePlayer.name}'s turn`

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

        gamecontroller.playRound(selectedRow, selectedColumn);

        updateScreen();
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