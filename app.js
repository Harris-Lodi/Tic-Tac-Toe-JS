const board = document.getElementById('board');
const reset = document.getElementById('reset');
const statusMessage = document.getElementById('status-message');
const playerXMovesList = document.getElementById('playerX-moves');
const playerOMovesList = document.getElementById('playerO-moves');

let currentPlayer = 'X';
let boardState = ['', '', '', '', '', '', '', '', ''];
let playerXMoves = [];
let playerOMoves = [];
let gameActive = true;

function render() {
    board.innerHTML = '';
    boardState.forEach((cell, index) => {
        const cellEl = document.createElement('div');
        cellEl.classList.add('cell');
        if (cell) {
            cellEl.classList.add(cell);
        }
        cellEl.textContent = cell;
        cellEl.addEventListener('click', () => handleClick(index));
        board.appendChild(cellEl);
    });
}

function updateScoreboard() {
    playerXMovesList.innerHTML = '';
    playerOMovesList.innerHTML = '';
    playerXMoves.forEach(move => {
        const li = document.createElement('li');
        li.textContent = `Tile ${move + 1}`;
        playerXMovesList.appendChild(li);
    });
    playerOMoves.forEach(move => {
        const li = document.createElement('li');
        li.textContent = `Tile ${move + 1}`;
        playerOMovesList.appendChild(li);
    });
}

function updateStatus(message) {
    statusMessage.textContent = message;
}

function checkWinner() {
    const winningCombos = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6]             // diagonals
    ];

    for (const combo of winningCombos) {
        const [a, b, c] = combo;
        if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
            return boardState[a];
        }
    }
    return null;
}

function handleClick(index) {
    if (boardState[index] !== '' || !gameActive) {
        return;
    }
    boardState[index] = currentPlayer;
    if (currentPlayer === 'X') {
        playerXMoves.push(index);
    } else {
        playerOMoves.push(index);
    }
    render();
    updateScoreboard();
    const winner = checkWinner();
    if (winner) {
        updateStatus(`${winner} wins!`);
        gameActive = false;
    } else if (!boardState.includes('')) {
        updateStatus('Draw!');
        gameActive = false;
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateStatus(`Match is ongoing... Player ${currentPlayer}'s turn`);
    }
}

reset.addEventListener('click', () => {
    boardState = ['', '', '', '', '', '', '', '', ''];
    playerXMoves = [];
    playerOMoves = [];
    currentPlayer = 'X';
    gameActive = true;
    updateStatus(`Match is ongoing... Player ${currentPlayer}'s turn`);
    render();
    updateScoreboard();
});

updateStatus(`Match is ongoing... Player ${currentPlayer}'s turn`);
render();
