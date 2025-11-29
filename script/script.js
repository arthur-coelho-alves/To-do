    let container = document.querySelector(".main__itens");

    let clique = document.querySelector("a");
    clique.addEventListener("click", clicou);


    function clicou(){
        
        let pegar_title = document.querySelector(".input .title");
        let pegar_description = document.querySelector(".input .description");
        let valor_title = pegar_title.value;
        let valor_description = pegar_description.value;
            if(valor_title == "" || valor_description == ""){
                alert("Digite algo para adicionarmos.");
            }
            
            else{
            

            
            let p = document.createElement("p");
            let h1 = document.createElement("h1");

            let novo_item = document.createElement("div");
            novo_item.classList.add("item");

            h1.innerText = valor_title;
            p.innerText = valor_description;

            novo_item.append(h1, p)
            container.append(novo_item);

            
            }
            pegar_title.value = "";
            pegar_description.value = "";
    }