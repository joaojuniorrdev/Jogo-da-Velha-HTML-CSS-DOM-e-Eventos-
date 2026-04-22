// Declarando as variáveis globais//
let x = document.querySelector(".x");
let o = document.querySelector(".o");
let boxes = document.querySelectorAll(".box");
let buttons = document.querySelectorAll("#buttons-container button");
let messageContainer = document.querySelector("#message");
let messageText = document.querySelector("#message p");
let secondPlayer;


let msgExibida = messageText.textContent
console.log(msgExibida);


// contador de jogadas//
let player1 = 0;
let player2 = 0;

// Adicionando o evento de click aos boxes//
for (let i = 0; i < boxes.length; i++) {

    // Quando alguém clicar na caixa//
    boxes[i].addEventListener("click", function() {

        let el = checkEl(player1, player2);

       

        // Verificando se já tem X ou O//
        if(this.childNodes.length == 0){
        let cloneEl= el.cloneNode(true);

        this.appendChild(cloneEl);

        //computando as jogadas//
        if(player1 == player2){
            player1++
            if(secondPlayer == "ai-player"){
                // Função para a IA jogar//
                player2++
                computerPlay();
            }
        }else{
            player2++
        }

        // Verificar condição de vitória
        checkWinCondition();
        }
        })
}
// Evento para saber se é 1 ou 2 jogadores//
for(let i = 0; i < buttons.length; i++){
    buttons[i].addEventListener("click", function(){
        secondPlayer = this.getAttribute("id");
        for(let j = 0; j < buttons.length; j++){
            buttons[j].style.display = "none";
        }
        setTimeout(function(){
            let container = document.querySelector("#container");
            container.classList.remove("hide");
        }, 100);
    })
}
//Checar se é o turno do X ou O//   
function checkEl(player1, player2){
     if(player1 == player2){
            el = x;
        }
        else{
            el = o;
        }

        return el;
}

//Saber o ganhador//
function checkWinCondition(){
    let b1 = document.getElementById("block-1");
    let b2 = document.getElementById("block-2");
    let b3 = document.getElementById("block-3");
    let b4 = document.getElementById("block-4");
    let b5 = document.getElementById("block-5");
    let b6 = document.getElementById("block-6");
    let b7 = document.getElementById("block-7");
    let b8 = document.getElementById("block-8");
    let b9 = document.getElementById("block-9");

    // Horizontal 1-3//
    if(b1.childNodes.length > 0 && b2.childNodes.length > 0 && b3.childNodes.length > 0){

        let b1Child = b1.childNodes[0].className;
        let b2Child = b2.childNodes[0].className;
        let b3Child = b3.childNodes[0].className;
        if(b1Child == "x" && b2Child == "x" && b3Child == "x"){
            declareWinner("x")       
        }else if(b1Child == "o" && b2Child == "o" && b3Child == "o"){
            declareWinner("o")
        }
    }
     // Horizontal 4-6//
    if(b4.childNodes.length > 0 && b5.childNodes.length > 0 && b6.childNodes.length > 0){

        let b4Child = b4.childNodes[0].className;
        let b5Child = b5.childNodes[0].className;
        let b6Child = b6.childNodes[0].className;
        if(b4Child == "x" && b5Child == "x" && b6Child == "x"){
            declareWinner("x")       
        }else if(b4Child == "o" && b5Child == "o" && b6Child == "o"){
            declareWinner("o")
        }
    }
    // Horizontal 7-9//
    if(b7.childNodes.length > 0 && b8.childNodes.length > 0 && b9.childNodes.length > 0){

        let b7Child = b7.childNodes[0].className;
        let b8Child = b8.childNodes[0].className;
        let b9Child = b9.childNodes[0].className;
        if(b7Child == "x" && b8Child == "x" && b9Child == "x"){
            declareWinner("x")       
        }else if(b7Child == "o" && b8Child == "o" && b9Child == "o"){
            declareWinner("o")
        }
    }
    // Vertical 1-4-7//
    if(b1.childNodes.length > 0 && b4.childNodes.length > 0 && b7.childNodes.length > 0){

        let b1Child = b1.childNodes[0].className;
        let b4Child = b4.childNodes[0].className;
        let b7Child = b7.childNodes[0].className;
        if(b1Child == "x" && b4Child == "x" && b7Child == "x"){
            declareWinner("x")       
        }else if(b1Child == "o" && b4Child == "o" && b7Child == "o"){
            declareWinner("o")
        }
    }
    // Vertical 2-5-8//
    if(b2.childNodes.length > 0 && b5.childNodes.length > 0 && b8.childNodes.length > 0){

        let b2Child = b2.childNodes[0].className;
        let b5Child = b5.childNodes[0].className;
        let b8Child = b8.childNodes[0].className;
        if(b2Child == "x" && b5Child == "x" && b8Child == "x"){
            declareWinner("x")       
        }else if(b2Child == "o" && b5Child == "o" && b8Child == "o"){
            declareWinner("o")
        }
    }
     // Vertical 3-6-9//
    if(b3.childNodes.length > 0 && b6.childNodes.length > 0 && b9.childNodes.length > 0){

        let b3Child = b3.childNodes[0].className;
        let b6Child = b6.childNodes[0].className;
        let b9Child = b9.childNodes[0].className;
        if(b3Child == "x" && b6Child == "x" && b9Child == "x"){
            declareWinner("x")       
        }else if(b3Child == "o" && b6Child == "o" && b9Child == "o"){
            declareWinner("o")
        }
    }
    // Diagonal 1-5-9//
    if(b1.childNodes.length > 0 && b5.childNodes.length > 0 && b9.childNodes.length > 0){

        let b1Child = b1.childNodes[0].className;
        let b5Child = b5.childNodes[0].className;
        let b9Child = b9.childNodes[0].className;
        if(b1Child == "x" && b5Child == "x" && b9Child == "x"){
            declareWinner("x")       
        }else if(b1Child == "o" && b5Child == "o" && b9Child == "o"){
            declareWinner("o")
        }
    }
     // Diagonal 3-5-7//
    if(b3.childNodes.length > 0 && b5.childNodes.length > 0 && b7.childNodes.length > 0){

        let b3Child = b3.childNodes[0].className;
        let b5Child = b5.childNodes[0].className;
        let b7Child = b7.childNodes[0].className;
        if(b3Child == "x" && b5Child == "x" && b7Child == "x"){
            declareWinner("x")       
        }else if(b3Child == "o" && b5Child == "o" && b7Child == "o"){
            declareWinner("o")
        }
    }

    // Verificar empate//
    let counter = 0;
    for(let i = 0; i < boxes.length; i++){
        if(boxes[i].childNodes[0] != undefined){
            counter++
        }
    }
    if(counter == 9){
        declareWinner("velha")                                                                                                                                                                                                                                                                                                                                                                  
    }
}

function declareWinner(winner){
    let scoreboardX = document.querySelector("#x-score");
    let scoreboardY = document.querySelector("#o-score");
    let msg = "";
    if(winner == "x"){
        scoreboardX.textContent = parseInt(scoreboardX.textContent) + 1;
        msg = "O jogador 1 venceu!";
    }else if(winner == "o"){
        scoreboardY.textContent = parseInt(scoreboardY.textContent) + 1;
        msg = "O jogador 2 venceu!";
    } else{
        msg = "Deu velha!";
    } 
 
    // Exibir mensagem// 
    messageText.textContent = msg;
    messageContainer.classList.remove("hide"); 
    // Esconder mensagem//
    setTimeout(function(){
        messageContainer.classList.add("hide");
    }, 2000);
    // Zerar jogadas//
    player1 = 0;
    player2 = 0;
    // Remover X e O//
    let boxesToRemove = document.querySelectorAll(".box div");
    boxesToRemove.forEach(function(box) {
        box.remove();
    });
}

// Função para a IA jogar//
function computerPlay(){
    let cloneO = o.cloneNode(true);
    counter = 0
    filled = 0

    for(let i = 0; i < boxes.length; i++){
        let randomNumber = Math.floor(Math.random() * 5);
        // Só preencher se estiver vazio//
        if(boxes[i].childNodes[0] == undefined){
            if(randomNumber <= 1){
                boxes[i].appendChild(cloneO);
                counter++
                break;
            }
        } else{
            filled++
        }
    }
    if(counter == 0 && filled <9){
        computerPlay();
    }
    
}