import { gameboard } from "./gameboard.js"

export const gamecontroller = (function() {
    const Player = (name, token) => {
        return {name, token};
    };

    const players = [Player("X", "X"), Player("O", "O")];
    let activePlayer = players[0];
    let isGameOver = false;

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };

    const checkWinner = () => {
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
            if (checkWinner()){
                // WIN MESSAGE MISSING
                return
            };
            if (checkTie()){
                return
            };
            switchPlayerTurn();
        } else {
            // Idk yet, maybe make the square blink red for a moment?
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