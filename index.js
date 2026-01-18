const bgChangeBtn = document.getElementById('changeBg');
const resetBtn = document.getElementById('resetBtn');

function changeBg(){
    const red = Math.floor(Math.random()*256);
    const green = Math.floor(Math.random()*256);
    const blue = Math.floor(Math.random()*256);

    document.body.style.backgroundColor = `rgb(${red},${green},${blue})`;
}

bgChangeBtn.addEventListener('click', changeBg);

function resetBg(){
    document.body.style.backgroundColor = 'white';
}

resetBtn.addEventListener('click', resetBg);