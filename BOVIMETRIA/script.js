const input = document.getElementById("mensagem");
const chat = document.getElementById("contato");
const btn = document.getElementById("enviar");

// Envia a mensagem do usuário
function sendMessage(){
    const txt = input.value.trim();
    if(txt === "") return;

    // Cria a bolha da direita
    const msg = document.createElement("div");
    msg.className = "msg-right";
    msg.innerHTML = `<div class="bubble bubble-right">${txt}</div>`;

    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;

    input.value = "";
}

btn.addEventListener("click", sendMessage);

input.addEventListener("keydown", e => {
    if(e.key === "Enter") sendMessage();
});
