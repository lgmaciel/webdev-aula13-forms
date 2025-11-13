const txLogin = document.querySelector("#login")
const txSenha = document.querySelector("#senha")

function validarLogin() {
    //pegamos os valores dos campos
    const login = txLogin.value
    const senha = txSenha.value

    //testamos os valores (validação)
    if (login == "user" && senha=="12345") {
        // login válido
        window.alert("Login válido")
    } else {
        // login inválido
        window.alert("Login inválido")
    }
}

const btLogin = document.querySelector("#btLogin");

btLogin.addEventListener("click", validarLogin);



