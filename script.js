const container = document.querySelector('.container');
const button = document.querySelector('#btn');
const clearBtn = document.querySelector('#clearBtn');
const rainbowBtn = document.querySelector('#rainbowBtn');
const grayscaleBtn = document.querySelector('#grayscaleBtn');
const eraserBtn = document.querySelector('#eraserBtn');
const colorPicker = document.querySelector('#colorPicker');
const gridInfo = document.querySelector('#gridInfo');

let currentMode = 'eraser';
let currentColor = '#000000';

function makeGrid(n) {
    container.innerHTML = "";
    gridInfo.textContent = `Grid: ${n} x ${n}`;
    
    for (let i = 0; i < n * n; i++) {
        const dive = document.createElement('div');
        dive.classList.add('divs');
        dive.style.width = (100 / n) + "%";
        dive.style.height = (100 / n) + "%";
        container.appendChild(dive);
    }
    
    const dives = document.querySelectorAll('.divs');
    dives.forEach(dive => {
        dive.addEventListener('mouseover', () => {
            if (currentMode === 'color') {
                dive.style.backgroundColor = currentColor;
            } else if (currentMode === 'rainbow') {
                dive.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
            } else if (currentMode === 'grayscale') {
                let currentBg = dive.style.backgroundColor;
                if (currentBg === 'white' || currentBg === '') {
                    dive.style.backgroundColor = 'rgb(230, 230, 230)';
                } else {
                    let match = currentBg.match(/\d+/g);
                    if (match) {
                        let value = Math.max(0, parseInt(match[0]) - 25);
                        dive.style.backgroundColor = `rgb(${value}, ${value}, ${value})`;
                    }
                }
            } else if (currentMode === 'eraser') {
                dive.style.backgroundColor = 'white';
            }
        });
    });
}

makeGrid(16);

button.addEventListener('click', () => {
    let n = prompt("How many squares per side? (Max 100):");
    n = parseInt(n);
    if (n > 0 && n <= 100) {
        makeGrid(n);
    } else {
        alert("Enter a number between 1 and 100!");
    }
});

clearBtn.addEventListener('click', () => {
    const dives = document.querySelectorAll('.divs');
    dives.forEach(dive => dive.style.backgroundColor = 'white');
});

rainbowBtn.addEventListener('click', () => {
    currentMode = 'rainbow';
    [rainbowBtn, grayscaleBtn, eraserBtn].forEach(btn => btn.classList.remove('active'));
    rainbowBtn.classList.add('active');
});

grayscaleBtn.addEventListener('click', () => {
    currentMode = 'grayscale';
    [rainbowBtn, grayscaleBtn, eraserBtn].forEach(btn => btn.classList.remove('active'));
    grayscaleBtn.classList.add('active');
});

eraserBtn.addEventListener('click', () => {
    currentMode = 'eraser';
    [rainbowBtn, grayscaleBtn, eraserBtn].forEach(btn => btn.classList.remove('active'));
    eraserBtn.classList.add('active');
});

colorPicker.addEventListener('input', (e) => {
    currentColor = e.target.value;
    currentMode = 'color';
});