function mudarcor(){
    //obter o elemento quadrado
    let quadrado = document.getElementById('quadrado')

    //modificando elemento
    quadrado.style.backgroundColor = 'red'
}

function mudarforma(){
    let quadrado = document.getElementById('quadrado')

    quadrado.style.borderRadius = "50%"
}

function mudeforma(){
    let quadrado = document.getElementById('quadrado')

    quadrado.style.borderRadius = '0'
}

function voltar(){
    let quadrado = document.getElementById('quadrado')

    quadrado.style.backgroundColor = 'lightblue'
    quadrado.style.borderRadius = '0'
    quadrado.style.scale = '1'
    quadrado.style.rotate = '0deg'
    quadrado.style.border = 'solid 2px black'
    quadrado.style.backgroundImage = 'none'
}

function diminuir(){
    let quadrado = document.getElementById('quadrado')

    quadrado.style.scale = '0.5'
}

function aumentar(){
    let quadrado = document.getElementById('quadrado')

    quadrado.style.scale = '1.2'
}

function girar(){
    let quadrado = document.getElementById('quadrado')

    quadrado.style.transition = 'all 3s ease-in-out'
    quadrado.style.rotate = '360deg'
}

function surpresa(){
    let quadrado = document.getElementById('quadrado')

    quadrado.style.transition = 'all 3s ease-in-out'
    quadrado.style.backgroundSize = '100% 100%'
    quadrado.style.scale = '1.2'
    quadrado.style.rotate = '360deg'
    quadrado.style.backgroundColor = 'pink'
    quadrado.style.borderRadius = '50%'
    quadrado.style.border = 'solid 1px salmon'
    quadrado.style.backgroundImage = 'url(https://i.redd.it/i-made-kirbys-emotes-into-transparent-gifs-for-you-to-use-v0-n4iz2zypyir81.gif?width=1080&auto=webp&s=c1c91993d41b62ef5695f7e143513fb3fa399343)'
}