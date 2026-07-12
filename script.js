//==========================================
// VARIABLES GLOBALES
//==========================================

let beesVisible = false;
let textVisible = false;
let rainbowVisible = false;
let fieldVisible = false;
let autoSeason = false;
let seasonInterval = null;

let currentSeason = "spring";


//Estaciones mostrar
const seasonNames={

    spring:"Primavera",

    summer:"Verano",

    autumn:"Otoño",

    winter:"Invierno"

};

const springBtn = document.getElementById("springBtn");
const summerBtn = document.getElementById("summerBtn");
const autumnBtn = document.getElementById("autumnBtn");
const winterBtn = document.getElementById("winterBtn");

//Botones estaciones 

springBtn.onclick = ()=>setSeason("spring");

summerBtn.onclick = ()=>setSeason("summer");

autumnBtn.onclick = ()=>setSeason("autumn");

winterBtn.onclick = ()=>setSeason("winter");



let particles = [];

const canvas = document.getElementById("textCanvas");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

window.addEventListener("resize", () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
});


//==========================================
// BOTONES
//==========================================

const clearButton = document.getElementById("clearFlowers");
const beesButton = document.getElementById("toggleBees");
const themeButton = document.getElementById("toggleTheme");
const messageButton = document.getElementById("showMessage");
const rainbowButton = document.getElementById("toggleRainbow");

const fieldButton = document.getElementById("flowerField");
fieldButton.addEventListener("click", toggleFlowerField);
const autoSeasonBtn = document.getElementById("autoSeason");

autoSeasonBtn.addEventListener("click", toggleAutoSeason);

const seasons = [
    "spring",
    "summer",
    "autumn",
    "winter"
];

let seasonIndex = 0;



//==========================================
// EVENTOS
//==========================================

// Crear flores
document.addEventListener("click", (e)=>{

    if(e.target.tagName === "BUTTON") return;

    createFlower(e.clientX,e.clientY);

});

// Limpiar flores
clearButton.addEventListener("click", clearFlowers);

// Mostrar/Ocultar abejas
beesButton.addEventListener("click", toggleBees);

// Día/Noche
themeButton.addEventListener("click", toggleNight);

// Mensaje
messageButton.addEventListener("click", toggleMessage);




//==========================================
// FLORES
//==========================================



function createFlower(x, y) {

    const flower = document.createElement('div');
    flower.className = 'flower';
    flower.style.left = (x - 50) + 'px';
    flower.style.top = (y - 50) + 'px';

    for (let i = 1; i <= 12; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        flower.appendChild(petal);
    }

    const center = document.createElement('div');
    center.className = 'flower-center';
    flower.appendChild(center);

    const stem = document.createElement('div');
    stem.className = 'stem';
    flower.appendChild(stem);

    const leaf1 = document.createElement('div');
    leaf1.className = 'leaf';
    flower.appendChild(leaf1);

    const leaf2 = document.createElement('div');
    leaf2.className = 'leaf';
    flower.appendChild(leaf2);

    document.body.appendChild(flower);

    setTimeout(() => {
        flower.style.animation += ", sway 4s ease-in-out infinite";
    }, 1500);

    if (Math.random() < 0.3) {
        createSparkle(x, y);
    }

}


function createSparkle(x, y) {

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";
    sparkle.innerHTML = " ";

    sparkle.style.left = (x + Math.random()*40 - 20) + "px";
    sparkle.style.top  = (y + Math.random()*40 - 20) + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    },2000);

}

function clearFlowers(){

    document.querySelectorAll(".flower").forEach(flower=>{
        flower.remove();
    });

}


//==========================================
// ABEJAS
//==========================================

function createBees(amount){

    if(beesVisible) return;

    beesVisible = true;

    const container = document.getElementById("bees");

    container.innerHTML = "";

    for(let i=0;i<amount;i++){

        const bee = document.createElement("div");

        bee.className = "bee";

        bee.innerHTML = `
            <div class="wing left"></div>
            <div class="wing right"></div>
            <div class="bee-head"></div>
            <div class="bee-body"></div>
        `;

        bee.style.left = (-100 - Math.random()*300) + "px";
        bee.style.top  = (Math.random()*(window.innerHeight-200)) + "px";

        bee.style.animationDuration = (10 + Math.random()*15) + "s";
        bee.style.animationDelay = (-Math.random()*20) + "s";

        const size = 0.7 + Math.random()*0.7;

        bee.style.width = (28*size)+"px";
        bee.style.height = (20*size)+"px";

        container.appendChild(bee);

    }

}

function removeBees(){

    document.getElementById("bees").innerHTML="";

    beesVisible=false;

}

function toggleBees(){

    if(beesVisible){

        removeBees();
        beesButton.textContent="Abejas";

    }else{

        createBees(40);
        beesButton.textContent="Ocultar";

    }

}


//==========================================
// CAMBIO DÍA/NOCHE
//==========================================

function toggleNight(){

    document.body.classList.toggle("night");

    if(document.body.classList.contains("night")){

        themeButton.textContent="Día";

    }else{

        themeButton.textContent="Noche";

        // borrar mensaje al volver al día
        hideText();

        nightMessageBtn.textContent="Mensaje";

    }

}


//==========================================
// ESTRELLAS FUGACES
//==========================================

function shootingStar(){

    if(!document.body.classList.contains("night")) return;

    const star=document.createElement("div");

    star.className="shooting-star";

    const startX=Math.random()*window.innerWidth*0.7;
    const startY=Math.random()*window.innerHeight*0.35;

    const distance=500+Math.random()*500;
    const angle=20+Math.random()*25;
    const size=2+Math.random()*3;

    star.style.left=startX+"px";
    star.style.top=startY+"px";
    star.style.width=size+"px";
    star.style.height=size+"px";

    document.body.appendChild(star);

    star.animate([

        {
            transform:`translate(0,0) rotate(${angle}deg)`,
            opacity:0
        },

        {
            opacity:1,
            offset:0.1
        },

        {
            transform:`translate(${distance}px,${distance*0.55}px) rotate(${angle}deg)`,
            opacity:0
        }

    ],{

        duration:900+Math.random()*900,
        easing:"ease-out"

    });

    setTimeout(()=>{
        star.remove();
    },2000);

}

setInterval(()=>{

    if(!document.body.classList.contains("night")) return;

    const cantidad=Math.floor(Math.random()*4)+2;

    for(let i=0;i<cantidad;i++){

        setTimeout(shootingStar,i*500);

    }

},5000);


//==========================================
// LUCIÉRNAGAS
//==========================================

function createFireflies(amount=60){

    const c=document.getElementById("fireflies");

    for(let i=0;i<amount;i++){

        const f=document.createElement("div");

        f.className="firefly";

        f.style.left=Math.random()*100+"%";
        f.style.top=Math.random()*100+"%";

        f.style.animationDelay=Math.random()*6+"s";

        c.appendChild(f);

    }

}

createFireflies();


//==========================================
// BRILLITOS DEL FONDO
//==========================================

function createBackgroundSparkles(amount){

    const container=document.querySelector(".sparkles");

    for(let i=0;i<amount;i++){

        const sparkle=document.createElement("div");

        sparkle.className="sparkle-dot";

        sparkle.style.left=Math.random()*100+"%";
        sparkle.style.top=Math.random()*100+"%";

        const size=Math.random()*4+2;

        sparkle.style.width=size+"px";
        sparkle.style.height=size+"px";

        sparkle.style.setProperty("--time",(Math.random()*4+2)+"s");

        sparkle.style.animationDelay=Math.random()*5+"s";

        container.appendChild(sparkle);

    }

}

window.addEventListener("load",()=>{

    createBackgroundSparkles(80);

});


//==========================================
// TEXTO DE PARTÍCULAS
//==========================================

function getFontSize(text){

    let size=120;

    do{

        ctx.font=`bold ${size}px Poppins`;

        if(ctx.measureText(text).width < canvas.width*0.85){

            return size;

        }

        size-=4;

    }while(size>30);

    return 30;

}

function createText(text){

    // Vaciar partículas anteriores
    particles = [];

    // Ajustar el tamaño de la letra automáticamente
    const fontSize = getFontSize(text);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.font = `bold ${fontSize}px Poppins`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";

    // Dibujar el texto temporalmente
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    // Obtener los píxeles del texto
    const img = ctx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
    );

    // Borrar el texto
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Crear partículas
    for(let y = 0; y < img.height; y += 4){

        for(let x = 0; x < img.width; x += 4){

            const alpha = img.data[(y * img.width + x) * 4 + 3];

            if(alpha > 150){

                particles.push({

                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,

                    tx: x,
                    ty: y,

                    size: Math.random() * 2 + 1.5

                });

            }

        }

    }

    animateParticles();

}

function animateParticles(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{

        p.x += (p.tx - p.x) * 0.08;
        p.y += (p.ty - p.y) * 0.08;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle = "#fff9c4";
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#ffd54f";

        ctx.fill();

    });

    if(textVisible){
        requestAnimationFrame(animateParticles);
    }

}



function hideText(){

    textVisible = false;

    particles = [];

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

}

function toggleMessage(){

    if(textVisible){

        hideText();

        textVisible=false;

        return;

    }

    textVisible = true;
createText("Te quiero con todo mi corazón");

}


function toggleFlowerField(){

    if(fieldVisible){

        document.querySelectorAll(".fieldFlower").forEach(f=>f.remove());

        fieldVisible = false;

        fieldButton.textContent = "Campo";

        return;
    }

    createFlowerField();

    fieldVisible = true;

    fieldButton.textContent = "Ocultar";

}

function createFlowerField(){

    const amount = 220;

    const startY = window.innerHeight * 0.58;
    const endY   = window.innerHeight * 0.88;

    for(let i=0;i<amount;i++){

        const x = Math.random()*window.innerWidth;

        const y = startY + Math.random()*(endY-startY);

        const flower = document.createElement("div");

        flower.className = "flower fieldFlower";

        flower.style.left = x+"px";
        flower.style.top  = y+"px";

        flower.style.transform =
            "scale("+(0.25+Math.random()*0.45)+")";

        for(let j=0;j<12;j++){

            const petal=document.createElement("div");
            petal.className="petal";
            flower.appendChild(petal);

        }

        const center=document.createElement("div");
        center.className="flower-center";
        flower.appendChild(center);

        const stem=document.createElement("div");
        stem.className="stem";
        flower.appendChild(stem);

        const leaf1=document.createElement("div");
        leaf1.className="leaf";
        flower.appendChild(leaf1);

        const leaf2=document.createElement("div");
        leaf2.className="leaf";
        flower.appendChild(leaf2);

        document.body.appendChild(flower);

    }

}


// Estaciones cambio 
function setSeason(season){

    currentSeason = season;

    document.body.classList.remove(
        "spring",
        "summer",
        "autumn",
        "winter"
    );

    document.body.classList.add(season);

    document.getElementById("seasonInfo").innerHTML=

seasonNames[season]

+"<br><span id='seasonTimer'>10</span>s";

}



function startAutoSeason(){

    if(seasonInterval) return;

    autoSeason = true;

    seasonIndex = 0;

    setSeason(seasons[seasonIndex]);

    let seconds = 10;

    document.body.classList.remove("night");

    document.getElementById("seasonTimer").textContent = seconds;

    seasonInterval = setInterval(()=>{

        seconds--;

        document.getElementById("seasonTimer").textContent = seconds;

        // A los 5 segundos comienza la noche
        if(seconds == 5){

            document.body.classList.add("night");

        }

        // A los 0 cambia de estación
        if(seconds <= 0){

            document.body.classList.remove("night");

            seasonIndex++;

            if(seasonIndex >= seasons.length){
                seasonIndex = 0;
            }

            setSeason(seasons[seasonIndex]);

            seconds = 10;

        }

    },1000);

    autoSeasonBtn.textContent = "Detener";

}

function stopAutoSeason(){

    clearInterval(seasonInterval);

    seasonInterval = null;

    autoSeason = false;

    autoSeasonBtn.textContent = "Automático";

    document.getElementById("seasonInfo").innerHTML =
    seasonNames[currentSeason];

}

function toggleAutoSeason(){

    if(autoSeason){

        stopAutoSeason();

    }else{

        startAutoSeason();

        autoSeasonBtn.textContent="Detener";

    }

}



//finaliza y empieza primavera 
setSeason("spring");







const nightMessageBtn = document.getElementById("nightMessageBtn");

nightMessageBtn.onclick = ()=>{


    if(textVisible){

        hideText();

        nightMessageBtn.textContent="Mensaje";


    }else{


        createTextNight("Sea dia o noche estas en mi mente y nunca sales de mi mente");

        nightMessageBtn.textContent="Ocultar mensaje";


    }


};


function createTextNight(text){

    particles = [];

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


let size = Math.min(window.innerWidth * 0.06, 80);

ctx.font = `bold ${size}px Poppins`;


ctx.font = `bold ${size}px Poppins`;

ctx.textAlign = "center";
ctx.textBaseline = "middle";

ctx.fillStyle = "white";


const words = text.split(" ");
let lines = [];
let line = "";

const maxWidth = canvas.width * 0.75;


words.forEach(word=>{

    let testLine = line + word + " ";

    if(ctx.measureText(testLine).width > maxWidth){

        lines.push(line);

        line = word + " ";

    }else{

        line = testLine;

    }

});


lines.push(line);


lines.forEach((line,index)=>{

    ctx.fillText(
        line,
        canvas.width/2,
        canvas.height/2 + (index - lines.length/2)*size
    );

});


    const img = ctx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
    );


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    for(let y = 0; y < img.height; y += 5){

        for(let x = 0; x < img.width; x += 5){


            const alpha =
            img.data[(y * img.width + x) * 4 + 3];


            if(alpha > 150){

                particles.push({

                    x: Math.random()*canvas.width,
                    y: Math.random()*canvas.height,

                    tx:x,
                    ty:y,

                    size: Math.random()*4 + 2

                });

            }

        }

    }


    textVisible = true;

    animateParticles();

}



