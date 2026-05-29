const input = document.getElementById("tarefa");
const lista = document.getElementById("lista");
const botao = document.getElementById("btnAdicionar");

function adicionarTarefa(){

    const texto = input.value.trim();

    if(texto === ""){
        alert("Digite uma tarefa!");
        return;
    }

    // Criar item da lista
    const li = document.createElement("li");

    li.innerHTML = `
        <span class="tarefa-texto">
            ${texto}
        </span>

        <div class="acoes">

            <button class="concluir">
                ✔
            </button>

            <button class="excluir">
                ✖
            </button>

        </div>
    `;

    // Botão concluir
    const btnConcluir = li.querySelector(".concluir");

    btnConcluir.addEventListener("click", () => {
        li.classList.toggle("concluida");
    });

    // Botão excluir
    const btnExcluir = li.querySelector(".excluir");

    btnExcluir.addEventListener("click", () => {

        li.style.opacity = "0";
        li.style.transform = "translateX(30px)";

        setTimeout(() => {
            li.remove();
        }, 300);
    });

    // Adicionar na lista
    lista.appendChild(li);

    // Limpar input
    input.value = "";

    // Focar novamente
    input.focus();
}

// Clique no botão
botao.addEventListener("click", adicionarTarefa);

// Enter no teclado
input.addEventListener("keypress", (event) => {

    if(event.key === "Enter"){
        adicionarTarefa();
    }
});