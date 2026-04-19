const usernameInput=document.getElementById("username")
const passwordInput=document.getElementById("password")
const confirmInput=document.getElementById("confirm")
const submitButton=document.getElementById("submit")

function openLogin(){
    window.location.href="Login.html"
}
function charCheck(str){
    var pattern=new RegExp(
        "^(?=.*[-+_!@#$%^&*.,?])(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).+$"
    );
    if(pattern.test(str)){
        return true;
    }
    else{
        return false;
    }
}

submitButton.addEventListener('click', ()=>{
    const username=usernameInput.value;
    const password=passwordInput.value;
    const confirm=confirmInput.value;

    if(username.trim()===""||password.trim()===""||confirm.trim()===""){
        alert("Please ensure all fields are filled prior to submission");
        return;
    }
    else if(charCheck(password)===false){
        alert("Please ensure that your password contains at least one number, special character, uppercase and lowercase letter");
        return;
    }
    else if(password.length<=7||password.length>=21){
        alert("Please ensure that your password is between 8-20 characters in length");
        return;
    }
    else if(password !== confirm){
        alert("Please ensure that you've properly confirmed your password");
        return;
    }
    else{
        alert("Signup successful, reopening login tab")
        openLogin()
    }
})
