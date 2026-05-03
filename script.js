const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const passwordConfirmation = document.getElementById("password-confirmation");

form.addEventListener("submit", (event) => {
    event.preventDefault();

<<<<<<< HEAD
    checkForm();

    alert("FORMULÁRIO CRIADO COM SUCESSO!")
=======
    checkInputUsername();
>>>>>>> ca713126d38cbb05541c5e6460c1f44d421883a8
})

function checkInputUsername(){
    const usernameValue = username.value;

    if(usernameValue === ""){
        errorInput(username, "Preencha um username!")
    }else{
        const formItem = username.parentElement;
<<<<<<< HEAD
        formItem.className = "form-content"
=======
        formItem.classList = "form-content"
>>>>>>> ca713126d38cbb05541c5e6460c1f44d421883a8
    }

}

<<<<<<< HEAD
function checkInputEmail(){
    const emailValue = email.value;

    if(usernameValue === ""){
        errorInput(email, "O email é obrigatório!")
    }else{
        const formItem = email.parentElement;
        formItem.className = "form-content"
    }

}

function checkInputPassword(){
    const passwordValue = password.value;
    const confirmationPasswordValue = passwordConfirmation.value;

    if(confirmationPasswordValue == ""){
        errorInput(passwordConfirmation, "A confirmação da senha é obrigatória")
    }else if(confirmationPasswordValue !== passwordValue){
        errorInput(passwordConfirmation, "As senhas não são iguai.")
    }else{
        const formItem = passwordConfirmation.parentElement;
        formItem.className = "form-content"
    }
}

function checkForm(){
    checkInputUsername();
    chackInputEmail();
    checkInputPassword();
    checkInputPasswordConfirmation();
    
    const formItens = form.querySelectorAll(".form-content")
    const isValid = [...formItens].every( (item) => {
        return item.className === "form-content"
    });

    console.log(isValid);

}
 

=======
>>>>>>> ca713126d38cbb05541c5e6460c1f44d421883a8
function errorInput(input, message){
    const formItem = input.parentElement;
    const textMesssage = formItem.querySelector("a")

    textMesssage.innerText = message;

    formItem.className = "form-content error"
}