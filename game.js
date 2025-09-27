// --- Room challenge logic ---
const findWalletBtn = document.getElementById('find-wallet-btn');
const cleanRoomBtn = document.getElementById('clean-room-btn');
const adoptBtn2 = document.getElementById('adopt-btn2');
const roomMessage = document.getElementById('room-message');
let walletFound = false;
let roomCleaned = false;

if (findWalletBtn && cleanRoomBtn && adoptBtn2) {
    findWalletBtn.onclick = function() {
        walletFound = true;
        findWalletBtn.disabled = true;
        roomMessage.textContent = 'You found your wallet!';
        checkRoomTasks();
    };
    cleanRoomBtn.onclick = function() {
        roomCleaned = true;
        cleanRoomBtn.disabled = true;
        roomMessage.textContent = 'You cleaned your room!';
        checkRoomTasks();
    };
    function checkRoomTasks() {
        if (walletFound && roomCleaned) {
            roomMessage.textContent = 'All tasks complete! You can now adopt the dog.';
            adoptBtn2.style.display = 'inline-block';
        }
    }
}
// --- Screen logic ---
const startScreen = document.getElementById('start-screen');
const dogSelectScreen = document.getElementById('dog-select-screen');
const mazeChallenge = document.getElementById('maze-challenge');
const roomChallenge = document.getElementById('room-challenge');
const finalScreen = document.getElementById('final-screen');

document.getElementById('start-btn').onclick = function() {
    startScreen.style.display = 'none';
    dogSelectScreen.style.display = 'block';
};

document.getElementById('choose-dog1').onclick = function() {
    dogSelectScreen.style.display = 'none';
    mazeChallenge.style.display = 'block';
    setupMazeChallenge();
};

document.getElementById('choose-dog2').onclick = function() {
    dogSelectScreen.style.display = 'none';
    roomChallenge.style.display = 'block';
};

// --- Maze challenge logic ---
function setupMazeChallenge() {
    // Harder maze: 10x10 grid, winding path
    const maze = [
      [0,1,1,1,1,1,1,1,1,1],
      [0,0,0,0,1,0,0,0,0,1],
      [1,1,1,0,1,0,1,1,0,1],
      [1,0,0,0,0,0,1,0,0,0],
      [1,0,1,1,1,0,1,0,1,1],
      [1,0,1,0,0,0,1,0,0,1],
      [1,0,1,0,1,1,1,1,0,1],
      [1,0,0,0,1,0,0,0,0,1],
      [1,1,1,0,1,0,1,1,0,1],
      [1,1,1,0,0,0,1,1,0,0]
    ];
    let dollRow = 0;
    let dollCol = 0;
    const cellSize = 70;
    let checkpoint1Passed = false;
    let checkpoint2Passed = false;
    let reachedDog = false;
    const mazeDiv = document.getElementById('maze');
    mazeDiv.innerHTML = '';
    // Render maze grid
    for (let r = 0; r < maze.length; r++) {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'row';
        for (let c = 0; c < maze[r].length; c++) {
            const cellDiv = document.createElement('div');
            cellDiv.className = 'cell ' + (maze[r][c] === 1 ? 'wall' : 'open');
            cellDiv.id = `cell-${r}-${c}`;
            rowDiv.appendChild(cellDiv);
        }
        mazeDiv.appendChild(rowDiv);
    }
    // Add doll, checkpoints, dog
    const dollElem = document.createElement('img');
    dollElem.src = 'https://cdn.pixabay.com/photo/2016/03/31/20/11/doll-1294954_1280.png';
    dollElem.id = 'doll';
    dollElem.className = 'character';
    dollElem.style.position = 'absolute';
    mazeDiv.appendChild(dollElem);
    const checkpoint1 = document.createElement('img');
    checkpoint1.src = 'https://cdn.pixabay.com/photo/2012/04/13/00/22/heart-31222_1280.png';
    checkpoint1.id = 'checkpoint1';
    checkpoint1.className = 'item';
    checkpoint1.style.position = 'absolute';
    mazeDiv.appendChild(checkpoint1);
    const checkpoint2 = document.createElement('img');
    checkpoint2.src = 'https://cdn.pixabay.com/photo/2012/04/13/00/22/heart-31222_1280.png';
    checkpoint2.id = 'checkpoint2';
    checkpoint2.className = 'item';
    checkpoint2.style.position = 'absolute';
    mazeDiv.appendChild(checkpoint2);
    const dogElem = document.createElement('img');
    dogElem.src = 'https://cdn.pixabay.com/photo/2017/01/06/19/15/dog-1958559_1280.png';
    dogElem.id = 'dog';
    dogElem.className = 'character';
    dogElem.style.position = 'absolute';
    mazeDiv.appendChild(dogElem);

    function updatePositions() {
        dollElem.style.top = (dollRow * cellSize + 10) + 'px';
        dollElem.style.left = (dollCol * cellSize + 10) + 'px';
        checkpoint1.style.top = (3 * cellSize + 20) + 'px';
        checkpoint1.style.left = (5 * cellSize + 20) + 'px';
        checkpoint2.style.top = (7 * cellSize + 20) + 'px';
        checkpoint2.style.left = (1 * cellSize + 20) + 'px';
        // Dog always at finish line
        dogElem.style.top = (9 * cellSize + 10) + 'px';
        dogElem.style.left = (9 * cellSize + 10) + 'px';
        dogElem.style.opacity = '1';
    }
    updatePositions();

    document.onkeydown = function(e) {
        let newRow = dollRow;
        let newCol = dollCol;
        if (e.key === 'ArrowLeft') newCol--;
        else if (e.key === 'ArrowRight') newCol++;
        else if (e.key === 'ArrowUp') newRow--;
        else if (e.key === 'ArrowDown') newRow++;
        // Block moving to dog until both sacrifices are done
        if (newRow === 9 && newCol === 9 && (!checkpoint1Passed || !checkpoint2Passed)) {
            document.getElementById('maze-message').textContent = 'You must complete both sacrifices before reaching the dog!';
            return;
        }
        // Wall feedback
        if (
            newRow >= 0 && newRow < maze.length &&
            newCol >= 0 && newCol < maze[0].length &&
            maze[newRow][newCol] === 1
        ) {
            // Shake effect on doll
            dollElem.classList.add('shake');
            setTimeout(() => dollElem.classList.remove('shake'), 300);
            document.getElementById('maze-message').textContent = 'You cannot go through the black dots!';
            return;
        }
        if (
            newRow >= 0 && newRow < maze.length &&
            newCol >= 0 && newCol < maze[0].length &&
            maze[newRow][newCol] === 0
        ) {
            dollRow = newRow;
            dollCol = newCol;
            updatePositions();
        }
        // Checkpoint 1
        if (!checkpoint1Passed && dollRow === 3 && dollCol === 5) {
            checkpoint1.style.opacity = '0';
            checkpoint1Passed = true;
            document.getElementById('sacrifice-area').style.display = 'block';
            document.getElementById('maze-message').textContent = 'Checkpoint 1: Choose a sacrifice to continue.';
        }
        // Checkpoint 2
        if (checkpoint1Passed && !checkpoint2Passed && dollRow === 7 && dollCol === 1) {
            checkpoint2.style.opacity = '0';
            checkpoint2Passed = true;
            document.getElementById('sacrifice-area').style.display = 'block';
            document.getElementById('maze-message').textContent = 'Checkpoint 2: Choose a sacrifice to continue.';
        }
        // Dog
        if (checkpoint1Passed && checkpoint2Passed && !reachedDog && dollRow === 9 && dollCol === 9) {
            reachedDog = true;
            document.getElementById('adopt-btn').style.display = 'inline-block';
            document.getElementById('maze-message').textContent = 'You reached the dog! Make your final sacrifice to adopt.';
            // Show congrats popup
            const congrats = document.createElement('div');
            congrats.textContent = '🎉 Congrats! 🎉';
            congrats.style.position = 'fixed';
            congrats.style.top = '40%';
            congrats.style.left = '50%';
            congrats.style.transform = 'translate(-50%, -50%)';
            congrats.style.background = '#fff';
            congrats.style.color = '#2196f3';
            congrats.style.fontSize = '2em';
            congrats.style.padding = '30px 60px';
            congrats.style.borderRadius = '18px';
            congrats.style.boxShadow = '0 4px 24px rgba(33,150,243,0.18)';
            congrats.style.zIndex = '9999';
            document.body.appendChild(congrats);
            setTimeout(() => { congrats.remove(); }, 2000);
        }
    };
}
