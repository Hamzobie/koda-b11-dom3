function chessBoard (){
    const deck = document.createElement("div")
    const row = ["A", "B", "C","D","F","G","H","I"]
    deck.setAttribute("class","deck")
    for(let i = 1; i<=8;i++){
        const alphabet = document.createElement("p")
        alphabet.textContent = row[i-1]
        alphabet.setAttribute("class","text")
        deck.appendChild(alphabet)
        for (let j = 1; j <=8; j++) {
            const square = document.createElement("div")
            if(i%2 == 0){
                if(j%2 == 0){
                    square.setAttribute("class","white")
                    deck.appendChild(square)
                }else{
                    square.setAttribute("class","black")
                    deck.appendChild(square)
                }
            } else{
                if(j%2 == 0){
                    square.setAttribute("class","black")
                    deck.appendChild(square)
                }else{
                    square.setAttribute("class","white")
                    deck.appendChild(square)
                }
            }       
        }
    }
    console.log(deck)
    document.body.append(deck)
}


chessBoard()