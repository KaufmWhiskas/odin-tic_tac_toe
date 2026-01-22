export const gameboard = (function () {
    const board = [
        [" ", " ", " "],
        [" ", " ", " "],
        [" ", " ", " "]
    ];

    const getBoard = () => board.map(row => [...row]);

    const placeToken = (token, rowIndex, columnIndex) => {
    if(board[rowIndex][columnIndex] === " "){
        board[rowIndex][columnIndex] = token;
        return true;
    } else {
        return false;
    }
    }

    const resetBoard = () => {
        board[0] = [" ", " ", " "];
        board[1] = [" ", " ", " "];
        board[2] = [" ", " ", " "];
    }

    return { getBoard, placeToken, resetBoard }
})();