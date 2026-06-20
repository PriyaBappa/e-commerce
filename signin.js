function toggleHelp(){
    let box = document.getElementById("helpBox");

    if(box.style.display === "block"){
        box.style.display = "none";
    }else{
        box.style.display = "block";
    }
}

document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    let email = document.getElementById("email").value;

    if(email === ""){
        alert("Enter email or phone number");
        return;
    }

    alert("Login Submitted");
    window.location.href = "index.html";
});

