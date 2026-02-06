const redBtn = document.querySelector('.red');
const greenBtn = document.querySelector('.green');
const yellowBtn = document.querySelector('.yellow');
const messenger = document.querySelector('.message');

const click =  (text) =>{
    messenger.textContent = text;
}

redBtn.onclick = () =>click("стоп")
yellowBtn.onclick = () =>click("подождите")
greenBtn.onclick = () =>click("идите")

