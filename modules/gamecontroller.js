import { gameboard } from "./gameboard.js"

export const gamecontroller = (function() {
    const Player = (name, token) => {
        return {name, token};
    };

    const players = [Player("playerX", "X"), Player("playerO", "O")];
    let activePlayer = players[0];
    let isGameOver = false;

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };

    const checkWinner = () => {
        // currentGameboard
        let board = gameboard.getBoard().flat();

        const winningLines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
        ];

        for (let i = 0; i < winningLines.length; i++){
            const [a, b, c] = winningLines[i];

            if (board[a] !== " " && board[a] === board[b] && board[b] === board[c]){
                isGameOver = true;
                return true;
            }
        }
        return false;
    };

    const checkTie = () => {
        if (!gameboard.getBoard().flat().includes(" ")){
            isGameOver = true;
            return true
        }
    }

    const playRound = (row, column) => {
        if (isGameOver)return

        const moveSuccess = gameboard.placeToken(activePlayer.token, row, column);

        if (moveSuccess){
            console.log(`${activePlayer.name} placed ${activePlayer.token} at ${row} ${column}`)
            if (checkWinner()){
                console.log(`${activePlayer.name} won the game!`)
                return
            };
            if (checkTie()){
                console.log("It's a Tie!");
                return
            };
            switchPlayerTurn();
        } else {
            console.log("Spot already taken, try again.");
        }
    };

    const resetGame = () => {
        gameboard.resetBoard();
        isGameOver = false;
        activePlayer = players[0];
    }

    const getActivePlayer = () => activePlayer;

    return { playRound, getActivePlayer, resetGame }
}())