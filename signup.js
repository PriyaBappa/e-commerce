document.getElementById("signupForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if(name === "" || email === "" || password === ""){
        alert("Please fill all fields");
        return;
    }

    if(password !== confirmPassword){
        alert("Passwords do not match");
        return;
    }

    // ⭐ Save user (Temporary Local Storage)
    let user = {
        name:name,
        email:email,
        password:password
    };

    localStorage.setItem("vogueUser", JSON.stringify(user));

    alert("Account Created Successfully!");

    // Redirect to Signin Page
    window.location.href = "signin.html";

});
