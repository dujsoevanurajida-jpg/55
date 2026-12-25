
let currentPlayer = 'X';
let gameOver = false;

function makeMove(index) {
    let cells = document.getElementsByClassName('cell');

    if (cells[index].innerHTML == '' && gameOver == false) {
        cells[index].innerHTML = currentPlayer;

        checkWinner();

        if (gameOver == false) {
            if (currentPlayer == 'X') {
                currentPlayer = 'O';
            } else {
                currentPlayer = 'X';
            }

            document.getElementById('message').innerHTML =
                'Ход: ' + currentPlayer;
        }
    }
}

function checkWinner() {
    let cells = document.getElementsByClassName('cell');

    let combinations = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    for (let i = 0; i < combinations.length; i++) {
        let a = combinations[i][0];
        let b = combinations[i][1];
        let c = combinations[i][2];

        if (cells[a].innerHTML != '' &&
            cells[a].innerHTML == cells[b].innerHTML &&
            cells[b].innerHTML == cells[c].innerHTML) {

            document.getElementById('message').innerHTML =
                'Победил: ' + currentPlayer;

            gameOver = true;
            return;
        }
    }

    let draw = true;

    for (let i = 0; i < cells.length; i++) {
        if (cells[i].innerHTML == '') {
            draw = false;
        }
    }

    if (draw == true) {
        document.getElementById('message').innerHTML = 'Ничья!';
        gameOver = true;
    }
}

function resetGame() {
    let cells = document.getElementsByClassName('cell');

    for (let i = 0; i < cells.length; i++) {
        cells[i].innerHTML = '';
    }

    currentPlayer = 'X';
    gameOver = false;

    document.getElementById('message').innerHTML = 'Ход: X';
}
