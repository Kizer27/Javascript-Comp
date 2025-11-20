let flashList = document.getElementsByClassName("flash")
setInterval(flashColor, 500);

function changeColor(squareId){
    let square = document.getElementById(squareId);
    let randomColor = getRandomColor();
    square.style.backgroundColor = randomColor;
}

function getRandomColor(){
    let letters = '0123456789ABCDEF';
    let color = '#';
    for ( let i = 0; i < 6; i++){
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function flashColor(){
    for(let i = 0; i < 9; i++){
        changeFlash(flashList[i])
    }
}

function changeFlash(item){
    let square = item;
    let randomColor = getRandomColor();
    square.style.backgroundColor = randomColor;
}