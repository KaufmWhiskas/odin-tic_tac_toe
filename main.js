import { gameboard } from "./modules/gameboard.js";
import { gamecontroller } from "./modules/gamecontroller.js";

const gameStart = function () {

}

const displayController = (function() {
    const boardDiv = document.querySelector(".gameboard");
    const playerTurnDiv = document.querySelector(".current-player");
    const dialog = document.querySelector("#player-dialog")
    const form = document.querySelector("#player-dialog form")
    const cancelBtn = document.querySelector("#cancel-btn")
    const submitBtn = document.querySelector("#submit-btn")
    const newGameBtn = document.querySelector(".buttons button");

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

    const showDialog = () => {
        dialog.showModal();
    }

    form.addEventListener("submit", (ele) => {
        ele.preventDefault();

        const p1Name = document.querySelector("#player1").value || "Player X";
        const p2Name = document.querySelector("#player2").value || "Player O"

        gamecontroller.changePlayerNames(p1Name, p2Name);

        gamecontroller.resetGame();
        updateScreen();

        dialog.close();
    });

    cancelBtn.addEventListener("click", () => {
        dialog.close();
    })

    newGameBtn.addEventListener("click", () => {
        showDialog();
    })

    showDialog();
    updateScreen();

    return { updateScreen };
})();

gameStart();