const password = document.getElementById("password");
const strengthBar = document.getElementById("strengthBar");
const togglePassword = document.getElementById("togglePassword");
const loginForm = document.getElementById("loginForm");
const themeBtn = document.getElementById("themeBtn");

/* Theme Toggle */

if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light");
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        localStorage.setItem("theme","light");
    }else{
        localStorage.setItem("theme","dark");
    }

});

/* Show Password */

togglePassword.addEventListener("click", () => {

    if(password.type === "password"){
        password.type = "text";
        togglePassword.textContent = "🙈";
    }else{
        password.type = "password";
        togglePassword.textContent = "👁";
    }

});

/* Password Strength */

password.addEventListener("input", () => {

    let value = password.value;
    let strength = 0;

    if(value.length >= 8) strength++;
    if(/[A-Z]/.test(value)) strength++;
    if(/[0-9]/.test(value)) strength++;
    if(/[^A-Za-z0-9]/.test(value)) strength++;

    switch(strength){

        case 1:
            strengthBar.style.width = "25%";
            strengthBar.style.background = "red";
            break;

        case 2:
            strengthBar.style.width = "50%";
            strengthBar.style.background = "orange";
            break;

        case 3:
            strengthBar.style.width = "75%";
            strengthBar.style.background = "yellow";
            break;

        case 4:
            strengthBar.style.width = "100%";
            strengthBar.style.background = "limegreen";
            break;

        default:
            strengthBar.style.width = "0%";
    }

});

/* Form Validation */

loginForm.addEventListener("submit", function(e){

    e.preventDefault();

    let email =
    document.getElementById("email").value.trim();

    let passwordValue =
    document.getElementById("password").value.trim();

    let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email === "" || passwordValue === ""){
        alert("All fields are required!");
        return;
    }

    if(!emailPattern.test(email)){
        alert("Please enter a valid email address!");
        return;
    }

    if(passwordValue.length < 6){
        alert("Password must contain at least 6 characters!");
        return;
    }

    alert("Login Successful!");

});

/* Particle Background */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

class Particle{

    constructor(){

        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.size = Math.random() * 3 + 1;

        this.speedX = (Math.random() - 0.5);
        this.speedY = (Math.random() - 0.5);
    }

    update(){

        this.x += this.speedX;
        this.y += this.speedY;

        if(this.x < 0 || this.x > canvas.width){
            this.speedX *= -1;
        }

        if(this.y < 0 || this.y > canvas.height){
            this.speedY *= -1;
        }

    }

    draw(){

        ctx.fillStyle = "rgba(255,255,255,0.8)";

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

    }

}

for(let i=0;i<100;i++){
    particles.push(new Particle());
}

function connectParticles(){

    for(let a=0;a<particles.length;a++){

        for(let b=a;b<particles.length;b++){

            let dx =
            particles[a].x - particles[b].x;

            let dy =
            particles[a].y - particles[b].y;

            let distance =
            dx*dx + dy*dy;

            if(distance < 12000){

                ctx.strokeStyle =
                "rgba(255,255,255,0.08)";

                ctx.beginPath();

                ctx.moveTo(
                    particles[a].x,
                    particles[a].y
                );

                ctx.lineTo(
                    particles[b].x,
                    particles[b].y
                );

                ctx.stroke();

            }

        }

    }

}

function animate(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach(particle => {

        particle.update();
        particle.draw();

    });

    connectParticles();

    requestAnimationFrame(animate);

}

animate();

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});