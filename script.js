function verificarlogin() {

    const emailcadastrado = "usuario@exemplo.com"
    const senhacadastrada = "senha123"

    const emaildigitado = document.getElementById("email").value.trim()
    const senhadigitada = document.getElementById("senha").value.trim()

    const success = document.getElementById("success")
    const error = document.getElementById("error")

    success.innerText = ""
    error.innerText = ""

    if (emaildigitado === "" || senhadigitada === ""){

        error.innerText = "Por favor, preencha todos os campos!"
        error.style.color = "red"
        return
    }

    if (emaildigitado === emailcadastrado && senhadigitada === senhacadastrada) {

        success.innerText = "Login com Sucesso!"
        success.style.color = "green"

    } else {

        error.innerText = "Email ou senha incorretos!"
        error.style.color = "red"
    }

}