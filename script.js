function chessBoard (){
    const deck = document.createElement("div")
    const row = ["1", "2", "3","4","5","6","7","8"]
    const col = [" ","A","B","C","D","E","F","G","H"]
    deck.setAttribute("class","deck")
    for(let i = 0; i<=8;i++){
        
        if(i>0){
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
        }else{
            
            for(let x = 0; x <col.length; x++){
                const num = document.createElement("p")
                num.textContent = col[x]
                num.setAttribute("class","col")
                deck.appendChild(num)

            }
        }
    }
    console.log(deck)
    document.body.append(deck)
}


chessBoard()