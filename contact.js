document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if(name === "" || email === "" || message === ""){
        alert("Please fill all required fields");
        return;
    }

    alert("Message Sent Successfully 💌");

    this.reset();
});

function openSocial(type){

    if(type === "insta"){
        window.open("https://www.instagram.com/", "_blank");
    }

    if(type === "fb"){
        window.open("https://www.facebook.com/", "_blank");
    }

    if(type === "tw"){
        window.open("https://www.twitter.com/", "_blank");
    }

}
