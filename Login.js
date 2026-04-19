const usernameInput=document.getElementById("username")
const passwordInput=document.getElementById("password")
const submitButton=document.getElementById("submit")
const attempts=document.getElementById("attempts")
var clickCount=0

const savedUsername="Benji37"
const savedPassword="AlphaTri0n!"

submitButton.addEventListener('click', ()=>{
    clickCount=Number(clickCount)+1;
    attempts.innerHTML=5-Number(clickCount);
    if(Number(clickCount)%5===0){
        submitButton.disabled=true;
        submitButton.innerText='The maximum number of attempts has been reached';
        clickCount=0;
        setTimeout(()=>{
            submitButton.disabled=false;
            submitButton.innerText='Login'
            attempts.innerHTML=5
        }, 5000)   
    }
    const username=usernameInput.value;
    const password=passwordInput.value;

    if(username.trim()===""||password.trim()===""){
        alert("Please ensure all fields are filled prior to submission");
        return;
    }
    if(username===savedUsername & password===savedPassword){
        alert("Login successful")
        window.location.href="Transition.html"
    }
    else{
        alert("Unsuccessful login attempt, please try again")
    }
})