// === VARIABLES GLOBALES ===
let estado = "Cargando"; 
let fondoInicio, fondoTrabajo, fondoPornografia, fondoUniversidad, imgCensura;
let botonVisible = true;
let mensajeSistema = "";
let puntaje = 0;
let musicaFondo;
let musicaIniciada = false;
let puntajeTotal = 0;
let recursosCargados = false; // 

//VARIABLES PARA INGRESO DE NOMBRE Y RANKING
let inputNombre;
let nombreJugador = "";
let rankingJugadores = []; 
let rankingCargado = false;

// Datos de PRUEBA 
const MOCK_RANKING_DATA = [
    { nombre: "TIGRE", puntos: 780 },
    { nombre: "DRAGON", puntos: 950 },
    { nombre: "FÉNIX", puntos: 620 },
];

// tabla de ranking estetica
let imgMarcoRanking; 
let imgEstrella;    
let offsetAnimacion = 0; 

// Armado de pinceles
let tiempoInicial, tiempoRestante = 35;
let imgMango, imgFerula, imgCerdas;
let piezas = [], slots = [];
let piezaSeleccionada = null, pincelesCompletos = 0;

// Examen
let preguntas = [
    { titulo: "Pintura famosa", pregunta: '¿Quién pintó "Mona Lisa"?', opciones: ["Leonardo da Vinci", "Pablo Picasso", "Vincent van Gogh"], correcta: 0 },
    { titulo: "Colores", pregunta: "¿Qué color se obtiene al mezclar rojo y azul?", opciones: ["Verde", "Morado", "Naranja"], correcta: 1 },
    { titulo: "Escultores", pregunta: '¿Quién es el autor de la escultura "David"?', opciones: ["Michelangelo", "Salvador Dalí", "Auguste Rodin"], correcta: 0 },
    { titulo: "Pintura impresionista", pregunta: '¿Quién pintó "Impresión, sol naciente"?', opciones: ["Claude Monet", "Vincent van Gogh", "Pablo Picasso"], correcta: 0 },
    { titulo: "Arte moderno", pregunta: '¿Quién pintó "Guernica"?', opciones: ["Pablo Picasso", "Salvador Dalí", "Henri Matisse"], correcta: 0 }
];
let indicePregunta = 0;

// Censura
let glitchRects = [], tiempoInicioCensura = 0;

// Juego conducir
let imgAuto, imgSemaforo, fondoAuto;
let autoX, autoY, autoW=80, autoH=140;
let velocidadAuto = 20;
let semaforos = [];
let semaforoVel = 4;
let puntajeConducir = 0;
let tiempoConducir = 0;

// Graffiti final
let fondoGraffiti, paredGraffiti, aerosolImg;
let paredBuffer;
let tiempoInicioGraffiti;
let duracionGraffiti = 25; 
let letras = [];
let palabraCompletada = false;

// Post-juego
let tiempoPost = 0;


// === PRELOAD ===
function preload() {
    //fondos
     fondoInicio = loadImage("img/indexnew.png", imageLoaded, imageError); 
    fondoUniversidad = loadImage("img/fondouni.avif");
    fondoTrabajo = loadImage("img/trabajo.avif");
    fondoPornografia = loadImage("img/hentai.avif");
    //censura
    imgCensura = loadImage("img/glitch.webp");
    //pinceles
    imgMango = loadImage("img/mango.png");
    imgFerula = loadImage("img/ferula.png");
    imgCerdas = loadImage("img/cerdas.png");
    //coducir
    imgAuto = loadImage("img/auto.png");
    imgSemaforo = loadImage("img/semaforo.png");
    fondoAuto = loadImage("img/fondoauto.avif");
    //graffiti
    fondoGraffiti = loadImage("img/fondograf.avif");
    paredGraffiti = loadImage("img/pared.jpg");
    aerosolImg = loadImage("img/aerosol.png");
    //musica
    musicaFondo = loadSound("sonidos/sonidojuego.mp3");
    //table de posiciones
    imgMarcoRanking = loadImage("img/cuadradoranking.png"); 
    imgEstrella = loadImage("img/estrella.png");           
}

// === CALLBACKS DE CARGA ===
function imageLoaded(img) {
    recursosCargados = true;
    console.log("RECURSOS PRINCIPALES CARGADOS.");
}
function imageError(err) {
    console.error("Error al cargar fondoInicio (posible Content-Type):", err);
    recursosCargados = true; 
}


// === inicia y crea un input ===
function setup() {
    createCanvas(900, 600);
    
    //input de nombre
    inputNombre = createInput('');
    inputNombre.style('font-size', '20px');
    inputNombre.style('width', '200px'); 
    inputNombre.attribute('placeholder', 'Ingresa tu nombre...'); 
    inputNombre.hide(); // Ocultar al iniciar
}

// === DRAW ===
function draw() {
    offsetAnimacion = sin(frameCount * 0.05) * 5;
    
    //  (Bloquea todo hasta que los recursos estén listos)
    if (estado === "Cargando") {
        background(0);
        fill(255);
        textSize(32);
        textAlign(CENTER, CENTER);
        text("Cargando...", width / 2, height / 2);
        
        if (recursosCargados) {
            estado = "ingresoNombre"; // Pasar al estado inicial real
        }
        return; // Salir de draw hasta que cargue
    }

    // CONTROL DE VISIBILIDAD GLOBAL DEL INPUT (DOM)
    if (estado === "ingresoNombre") {
        inputNombre.show();
    } else {
        inputNombre.hide();
    }
    
    background(0); 

    // Logica de estados del juego
    switch(estado){
        case "ingresoNombre": dibujarIngresoNombre(); break; 
        case "inicio": estado = "preExamen"; break; 
        case "preExamen": 
            dibujarPreJuego(
                fondoUniversidad,
                "Examen de ingreso universitario",
                "Un mal resultado puede significar que el estudiante solo puede acceder\n" +
                "a universidades menos reconocidas o técnicas, lo que cambia su trayectoria profesional futura.\n" +
                "Aprobar el Gaokao es visto como un logro vital, y fallar puede generar culpa, estrés y ansiedad." 
            ); 
            break;
        case "examen": dibujarExamen(); break;
        case "postExamen": dibujarPostJuego(); break;
        case "prePinceles": 
            dibujarPreJuego(
                fondoTrabajo,
                "Productividad laboral",
                "En China se espera que las personas trabajen muchas horas y con gran dedicación.\n" +
                "Esto se refleja en la cultura del “996” (9 a 21, seis días a la semana).\n" +
                "La productividad se considera una virtud moral ligada a disciplina y contribución social.\n" +
                "Sin embargo, este enfoque intenso genera altos niveles de estrés, ansiedad y agotamiento." 
            ); 
            break;
        case "armarPinceles": dibujarArmarPinceles(); break;
        case "postPinceles": dibujarPostJuego(); break;
        case "preCensura": 
            dibujarPreJuego(
                fondoPornografia,
                "Censura material ilegal",
                "En China, la pornografía está estrictamente prohibida por ley.\n" +
                "Su producción, distribución o acceso está bloqueado, y quienes la infringen\n" +
                "pueden recibir sanciones severas.\n" +
                "Culturalmente, se considera inmoral y contraria a los valores tradicionales,\n" +
                "y existe fuerte presión social para mantener comportamientos sexuales “aceptables”."
            ); 
            break;
        case "censura": dibujarCensura(); break;
        case "postCensura": dibujarPostJuego(); break;
        case "preConducir": dibujarPreJuego(
            fondoAuto,
            "Conductor responsable",
            "En China, la seguridad vial es muy importante.\nLas infracciones se sancionan severamente.\n" +
            "Hay campañas constantes de educación y concienciación.\nLa disciplina y el respeto a las normas de tránsito son esenciales.\n" +
            "Se usa tecnología para controlar el tráfico y prevenir accidentes."
        );
            break;
        case "conducir": dibujarConducir(); break;
        case "postConducir": dibujarPostJuego(); break;
        case "preGraffiti":
            dibujarPreJuego(
                fondoGraffiti,
                "Vandalizar espacios públicos",
                "En China, vandalizar las calles \n" +
                "pública es ilegal y puede traer multas, detención o incluso cárcel según la gravedad. \n" +
                "La ley es bastante estricta.\n" 
            );
            break;
        case "graffiti": dibujarGraffiti(); break;
        case "postGraffiti": dibujarPostJuego(); break;
        case "fin": dibujarFin(); break;
        case "ranking": dibujarRanking(); break; 
    }
}
// === MOUSE PRESSED ===
function mousePressed() {

    //  ACTIVAR MÚSICA SOLO CUANDO SE PRESIONA INICIAR
    if (!musicaIniciada && musicaFondo && botonVisible &&
        mouseX > width/2 - 60 && mouseX < width/2 + 60 &&
        mouseY > height - 180 && mouseY < height - 140) { 

        musicaFondo.setLoop(true);
        musicaFondo.setVolume(0.5);
        musicaFondo.play();
        musicaIniciada = true;
        console.log(" Música iniciada desde botón INICIAR");
    }

 //  CLICK PARA INICIAR JUEGO (DESDE INGRESO DE NOMBRE)

 if(estado === "ingresoNombre" && botonVisible && 
 mouseX > width/2 - 60 && mouseX < width/2 + 60 &&
 mouseY > height/2 + 130 && mouseY < height/2 + 170) { 

 // Obtener y validar nombre
let tempNombre = inputNombre.value().trim();
 if(tempNombre.length > 0 && tempNombre.length <= 15){
 nombreJugador = tempNombre;
 estado = "inicio"; 
 } else {
alert("Por favor, ingresa un nombre válido (1-15 caracteres).");
}
}


    //  DETECCIÓN DE BOTONES DE INICIO DE CADA JUEGO
    if(["inicio","preExamen","prePinceles","preCensura","preConducir","preGraffiti"].includes(estado)){
        if(botonVisible &&
            mouseX>width/2-60 && mouseX<width/2+60 &&
            mouseY>height-150 && mouseY<height-110){

            switch(estado){
                case "inicio":
                    estado = "preExamen";
                    break;

                case "preExamen":
                    estado = "examen";
                    indicePregunta = 0;
                    mensajeSistema = "";
                    break;

                case "prePinceles":
                    iniciarArmarPinceles();
                    break;

                case "preCensura":
                    iniciarCensura();
                    break;

                case "preConducir":
                    iniciarConducir();
                    break;

                case "preGraffiti":
                    iniciarGraffiti();
                    break;
            }
        }
    }
    
  
//  CLICK EN EL BOTÓN DE RANKING
else if(estado === "fin"){
    let btnX = width/2 - 100, btnY = height - 150, btnW = 200, btnH = 40;
    if(mouseX > btnX && mouseX < btnX + btnW && mouseY > btnY && mouseY < btnY + btnH) {
        guardarPuntaje(nombreJugador, puntajeTotal)
            .then(result => {
                estado = "ranking";
                loadRanking(); // Cargar los datos más recientes
            });
        return false;
    }
}

    
    //  CLICK EN EL BOTÓN DE VOLVER DEL RANKING
    else if(estado === "ranking"){
        let btnX = width/2 - 100, btnY = height - 80, btnW = 200, btnH = 40;
        if(mouseX > btnX && mouseX < btnX + btnW && mouseY > btnY && mouseY < btnY + btnH) {
            // Recargar la página para volver al inicio
            location.reload(); 
        }
    }

    //  CLICK EXAMEN
    else if(estado==="examen"){
        manejarClickExamen();
    }

    //  CLICK ARMAR PINCELES
    else if(estado==="armarPinceles"){
        manejarClickArmarPinceles();
    }

    //  CLICK CENSURA
    else if(estado==="censura"){
        manejarClickCensura();
    }

    //  CLICK CONDUCIR
    else if(estado==="conducir"){
        if(mouseX < width/2) autoX = max(autoX - velocidadAuto, 40);
        else autoX = min(autoX + velocidadAuto, width-autoW-40);
    }

    //  CLICK GRAFFITI
    else if(estado==="graffiti"){
        manejarClickGraffiti();   // esta es la función que suma nivel a cada letra
    }
}

function dibujarIngresoNombre() {
    //  Dibuja la imagen de fondo 
    image(fondoInicio, 0, 0, width, height);
    
    //  Marco y fondo semi-transparente
    noFill();           
    stroke(255);        
    strokeWeight(5);    
    rect(0, 0, width, height); 
    noStroke();         
    fill(0,160); 
    rect(40,40,width-80,height-80,20); 
    
    //  TEXTOS MOVIDOS Y CONSOLIDADOS
    fill(255); textAlign(CENTER);

    // Título Principal 
    textSize(42); 
    text("CIUDADANÍA CONDICIONADA", width/2, height/2 - 200);
    textFont('sans-serif'); 
    textSize(28);
    text("受限的公民身份", width/2, height/2 - 160);
    
    // Texto Descriptivo 
    textSize(20);
    text(
        "Cada ciudadano es un expediente con un número.\n" +
        "No importa quién seas, sino cómo te clasifica el algoritmo.\n" +
        "En las siguientes 5 pantallas demostrarás si cumpliste la admisión.\n", 
        width/2, 
        height/2 - 60 
    );

    // Prompt del Input 
    textSize(18);
    text("Ingresa tu nombre:", width/2, height/2 + 30); 

    // --- CÁLCULO DE POSICIÓN CENTRADA DEL INPUT 
    let canvasX = (windowWidth - width) / 2;
    let canvasY = (windowHeight - height) / 2;
    
    //  POSICIÓN Y DEL INPUT
    let inputY = canvasY + (height / 2) + 60; 
    let inputX = canvasX + (width / 2) - (inputNombre.width / 2);

    inputNombre.position(inputX, inputY);
// Botón de Inicio del juego
    let yOffset = 130; 

    // Botón (Rectángulo)
    stroke(0); 
    fill(255); 
    // POSICIÓN Y DEL BOTÓN
    rect(width/2 - 60, height/2 + yOffset, 120, 40, 10); 

    // Texto "COMENZAR"
    fill(0); 
    noStroke(); 
    textSize(16);
    text("COMENZAR", width/2, height/2 + yOffset + 22); 
    botonVisible = true;
}
// === DIBUJAR INICIO ===
function dibujarInicio(){
    image(fondoInicio,0,0,width,height);
    fill(0,160); noStroke(); rect(40,40,width-80,height-80,20);
    fill(255); textAlign(CENTER);
    textSize(48); text("INICIANDO...", width/2, height/2);

}

// === FUNCION GENERICA PRE-JUEGO ===
function dibujarPreJuego(fondo, titulo, descripcion){
    image(fondo,0,0,width,height);
    fill(0,160); noStroke(); rect(40,40,width-80,height-80,20);
    fill(255); textAlign(CENTER);
    textSize(32); text(titulo, width/2, 200);
    textSize(18); text(descripcion, width/2, 280);
    drawBotonIniciar();
}

// === BOTON INICIAR ===

function drawBotonIniciar(){
    botonVisible=true;
    let btnH = 40; 
    let btnY = height - 150; 
    

    fill(255); 
    noStroke(); 
    rect(width/2 - 60, btnY, 120, btnH, 10); 
    
  
    fill(0); 
    textSize(16);
    textAlign(CENTER, CENTER); 
    
 
    let textYCenter = btnY + btnH/2; 
    
    text("INICIAR", width/2, textYCenter); 
}

// === POST-JUEGO NIVEL COMPLETADO ===
function dibujarPostJuego() {

    background(0);

    // Borde blanco finito
    noFill();
    stroke(255);
    strokeWeight(2);
    rect(1, 1, width-2, height-2);

    // Texto principal
    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(20);
    text("NIVEL COMPLETADO", width/2, height/2 - 20);

    // Texto secundario en chino
    textSize(20);
    text("关卡完成", width/2, height/2 + 30);

    // Guardar tiempo de inicio
    if (tiempoPost === 0) tiempoPost = millis();

    // Avanzar automáticamente después de 2.5 segundos
    if (millis() - tiempoPost >= 2500) {
        tiempoPost = 0;
        switch(estado){
            case "postExamen": estado="prePinceles"; break;
            case "postPinceles": estado="preCensura"; break;
            case "postCensura": estado="preConducir"; break;
            case "postConducir": estado="preGraffiti"; break;
            case "postGraffiti": estado="fin"; break;
        }
    }
}
//examen
function dibujarExamen() {

    image(fondoUniversidad, 0, 0, width, height);
    fill(0,160); noStroke();
    rect(40,40,width-80,height-80,20);

    fill(255); 
    textAlign(CENTER, CENTER); 
    textSize(28);
    text("Haz click en la respuesta correcta", width/2, 80);

    if (indicePregunta < preguntas.length) {
        let p = preguntas[indicePregunta];
        let ventanaX = 150, ventanaY = 160, ventanaW = width - 300, ventanaH = 300;
        fill(0,180); rect(ventanaX, ventanaY, ventanaW, ventanaH, 15);

        fill(255); 
        textSize(20); 
        textAlign(CENTER, TOP);
        text(p.titulo, width/2, ventanaY + 20);
        textSize(16);
        text(p.pregunta, width/2, ventanaY + 60);

        textAlign(CENTER, CENTER); 

        for (let i = 0; i < p.opciones.length; i++) {
            let x = width/2 - 100;
            let y = ventanaY + 110 + i*60;
            let w = 200;
            let h = 40;

            fill(50); 
            rect(x, y, w, h, 8);

            fill(255); 
            text(p.opciones[i], x + w/2, y + h/2); // texto centrado
        }
    }

    if (mensajeSistema !== "") { 
        fill(255,0,0); 
        textSize(16); 
        textAlign(CENTER, CENTER);
        text(mensajeSistema, width/2, 500); 
    }
}

function manejarClickExamen() {
    if (indicePregunta >= preguntas.length) return;
    let p = preguntas[indicePregunta];
    let ventanaY = 160;

    for (let i = 0; i < p.opciones.length; i++) {
        let x = width/2 - 100;
        let y = ventanaY + 110 + i*60;
        let w = 200;
        let h = 40;

        if (mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h) {
            if(i===p.correcta){
                indicePregunta++;
                if(indicePregunta>=preguntas.length){ 
                    estado="postExamen"; 
                    tiempoPost=0; 
                    puntajeTotal++; // ✅ sumar punto por examen
                }
            } else {
                mensajeSistema="Respuesta incorrecta. Intenta de nuevo.";
                setTimeout(()=>{ mensajeSistema=""; },1000);
            }

        }
    }
}


// === ARMAR PINCELES ===

function iniciarArmarPinceles(){ 

    estado = "armarPinceles"; 
    
    piezas = []; 
    slots = []; 
    pincelesCompletos = 0; 
    tiempoInicial = millis(); 
    
    let cantidad = 5; 
    let tipos = ["mango", "ferula", "cerdas"];

    let w = 90, h = 180, espacio = 20; 
    let startX = (width - (cantidad * w + (cantidad - 1) * espacio)) / 2; 
    let startY = 150;

    // === CREAR SLOTS ===
    for (let i = 0; i < cantidad; i++) {
        slots.push({
            x: startX + i * (w + espacio),
            y: startY,
            w: w,
            h: h,
            colocado: { mango: false, ferula: false, cerdas: false },
            completo: false
        });
    }

    // === CREAR PIEZAS ===
    let piezaW = 50, piezaH = 50;
    let separacionX = 20, separacionY = 70;

    let totalPiezas = cantidad * tipos.length;
    let columnas = ceil(totalPiezas / 2);

    let contenedorW = columnas * piezaW + (columnas - 1) * separacionX;
    let startXpieza = (width - contenedorW) / 2;
    let startYpieza = startY + h + 40;

    for (let i = 0; i < cantidad; i++) {
        for (let t of tipos) {
            let img = (t === "mango" ? imgMango : (t === "ferula" ? imgFerula : imgCerdas));
            piezas.push({
                tipo: t,
                img: img,
                x: 0,
                y: 0,
                w: piezaW,
                h: piezaH
            });
        }
    }

    // === MEZCLAR PIEZAS ===
    for (let i = piezas.length - 1; i > 0; i--) { 
        let j = floor(random(i + 1)); 
        [piezas[i], piezas[j]] = [piezas[j], piezas[i]]; 
    }

    // === POSICIONAR PIEZAS ===
    for (let i = 0; i < piezas.length; i++) {
        let fila = floor(i / columnas);
        let col = i % columnas;

        piezas[i].x = startXpieza + col * (piezaW + separacionX);
        piezas[i].y = startYpieza + fila * separacionY;
    }
}

//     DIBUJAR PANTALLA DE PINCELES

function dibujarArmarPinceles(){

    image(fondoTrabajo, 0, 0, width, height);
    fill(0, 160); 
    noStroke(); 
    rect(40, 40, width - 80, height - 80, 20);

    fill(255);
    textAlign(CENTER);
    textSize(20);
    text("Armá los 5 pinceles en cada canasta antes de que acabe el tiempo.", width / 2, 60);

    textSize(14);
    let trans = floor((millis() - tiempoInicial) / 1000);
    tiempoRestante = max(35 - trans, 0);

    text("Tiempo restante: " + tiempoRestante + "s", width/2, 85);
    text("Pinceles completos: " + pincelesCompletos + "/5", width/2, 105);

    
    // === DIBUJAR SLOTS ===
    for (let s of slots) {
        stroke(s.completo ? color(0,200,0) : 180);
        strokeWeight(2);
        noFill();
        rect(s.x, s.y, s.w, s.h, 8);

        let tipos = ["mango","ferula","cerdas"];
        let imgs = { mango: imgMango, ferula: imgFerula, cerdas: imgCerdas };
        let colocadas = tipos.filter(t => s.colocado[t]).length;

        if (colocadas > 0) {
            let margen = 6;
            let piezaH = s.h / 3 - margen;
            let piezaW = piezaH;

            let cx = s.x + (s.w - piezaW) / 2;
            let cy = s.y + margen;

            for (let t of tipos) {
                if (s.colocado[t]) {
                    image(imgs[t], cx, cy, piezaW, piezaH);
                    cy += piezaH + margen;
                }
            }
        }
    }

    // === DIBUJAR PIEZAS ===
    for (let p of piezas) {
        if (piezaSeleccionada === p) {
            stroke(255, 220, 0);
            strokeWeight(2);
            noFill();
            rect(p.x - 2, p.y - 2, p.w + 4, p.h + 4, 6);
        }
        image(p.img, p.x, p.y, p.w, p.h);
    }

// === FINALIZAR PINCELES ===
if (estado === "armarPinceles") {
    //  Si completó los 5 pinceles GANA
    if (pincelesCompletos === 5) {
        piezaSeleccionada = null;
        estado = "postPinceles";
        tiempoPost = 0;
        puntajeTotal++;       // SUMA
    }

    //  Si se termina el tiempo 
    if (tiempoRestante === 0) {
        estado = "postPinceles";
        tiempoPost = 0;
        // no suma puntaje
    }
}
}
//         CLICK EN ARMAR PINCELES

function manejarClickArmarPinceles() {
    // Seleccionar pieza
    if (!piezaSeleccionada) {
        for (let p of piezas) {
            if (mouseX > p.x && mouseX < p.x + p.w &&
                mouseY > p.y && mouseY < p.y + p.h) {
                piezaSeleccionada = p;
                break;
            }
        }
    } 
    
    // Colocar pieza
    else {
        for (let s of slots) {
            if (mouseX > s.x && mouseX < s.x + s.w &&
                mouseY > s.y && mouseY < s.y + s.h) {

                if (!s.colocado[piezaSeleccionada.tipo]) {

                    s.colocado[piezaSeleccionada.tipo] = true;

                    // Si completo las 3 piezas → sumar pincel
                    if (Object.values(s.colocado).every(v => v)) {
                        s.completo = true;
                        pincelesCompletos++;
                    }

                    // Remover pieza
                    piezas = piezas.filter(p => p !== piezaSeleccionada);
                    piezaSeleccionada = null;
                    break;
                }
            }
        }
    }
}

// CENSURA


function iniciarCensura(){ 
    estado = "censura"; 
    glitchRects = []; 
    tiempoInicioCensura = millis(); 
}

function dibujarCensura(){
    // Fondo + marco
    image(fondoPornografia, 0, 0, width, height);
    fill(0,160);
    noStroke();
    rect(40, 40, width - 80, height - 80, 20);

    // Texto
    fill(255);
    textAlign(CENTER);
    textSize(24);
    text("Haz clic repetidamente para cubrir la imagen que viste en la web.", width/2, 90);

    // Imagen a censurar
    let imgX = width/2 - 200;
    let imgY = 170;
    let imgW = 400;
    let imgH = 300;

    image(imgCensura, imgX, imgY, imgW, imgH);

    // Borde
    noFill();
    stroke(255);
    strokeWeight(2);
    rect(imgX, imgY, imgW, imgH);

    // Rectángulos glitch
    noStroke();
    fill(0, 150);
    for (let r of glitchRects) {
        rect(r.x, r.y, r.w, r.h);
    }

    // Tiempo
    let tiempoPasado = (millis() - tiempoInicioCensura) / 1000;
    let tiempoRestante = max(0, 20 - floor(tiempoPasado));

    fill(255);
    textAlign(RIGHT);
    textSize(18);
    text(tiempoRestante + "s", width - 60, 70);

    // Condiciones de finalización
    if (
        tiempoRestante === 0 ||
        isImagenCompletamenteGlitcheada(imgX, imgY, imgW, imgH)
    ) {
        estado = "postCensura";
        tiempoPost = 0;
        puntajeTotal++; // ✅ sumar punto por censura

    }
}

function manejarClickCensura(){
    let imgX = width/2 - 200;
    let imgY = 170;
    let imgW = 400;
    let imgH = 300;

    // Solo colocar glitch dentro de la imagen
    if (
        mouseX > imgX && mouseX < imgX + imgW &&
        mouseY > imgY && mouseY < imgY + imgH
    ) {
        let w = random(45, 80);
        let h = random(45, 80);
        let x = mouseX - w/2;
        let y = mouseY - h/2;

        glitchRects.push({ x, y, w, h });
    }
}

// La imagen se considera cubierta cuando se hayan puesto suficientes rectángulos
function isImagenCompletamenteGlitcheada(x, y, w, h){
    return glitchRects.length >= 50;
}

//                CONDUCIR

function iniciarConducir() { 

    estado = "conducir"; 

    autoX = width/2 - autoW/2;
    autoY = height - 220;

    semaforos = [];
    tiempoConducir = millis();
    puntajeConducir = 0;   // ❗ choques = 0 al iniciar
}

function dibujarConducir() {

    // Fondo general
    background(50);

    let margen = 40;
    fill(0,160);
    noStroke();
    rect(margen, margen, width - 2*margen, height - 2*margen, 20);

    // Texto superior
    fill(255);
    textAlign(CENTER);
    textSize(24);
    text("Haz click hacia la derecha / izquierda\nEvita los semáforos rojos", width/2, margen + 35);

    // Zona de carretera
    let imgX = margen + 20;
    let imgY = margen + 80;
    let imgW = width - 2*margen - 40;
    let imgH = height - 2*margen - 140;

    image(fondoAuto, imgX, imgY, imgW, imgH);

    // Borde
    noFill();
    stroke(255);
    strokeWeight(2);
    rect(imgX, imgY, imgW, imgH);

    // Auto del jugador
    image(imgAuto, autoX, autoY, autoW, autoH);


    //      SPAWN SEMÁFOROS

    if (frameCount % 60 === 0) {
        let x = random(imgX + 30, imgX + imgW - 80);
        semaforos.push({
            x: x,
            y: imgY - 80,
            w: 50,
            h: 60
        });
    }


    //    DIBUJAR + MOVER + CHOQUES
    
    for (let i = semaforos.length - 1; i >= 0; i--) {
        let s = semaforos[i];
        s.y += semaforoVel;

        image(imgSemaforo, s.x, s.y, s.w, s.h);

        // --- COLISIÓN ---
        if (
            s.y + s.h > autoY &&
            s.y < autoY + autoH &&
            s.x + s.w > autoX &&
            s.x < autoX + autoW
        ) {
            puntajeConducir++;   // contar  cda choque
            semaforos.splice(i, 1);
            continue;
        }

        // --- Eliminar fuera de pantalla ---
        if (s.y > imgY + imgH) {
            semaforos.splice(i, 1);
        }
    }


    //   TIEMPO Y MOSTRAR DATOS

    fill(255);
    textSize(18);

    textAlign(LEFT);
    text("Choques: " + puntajeConducir, imgX, imgY + imgH + 40);

    let tiempoPasado = (millis() - tiempoConducir) / 1000;
    let tiempoRestante = max(0, 15 - floor(tiempoPasado));

    textAlign(RIGHT);
    text("Tiempo: " + tiempoRestante + "s", imgX + imgW, imgY + imgH + 40);

    //   FINALIZAR MINIJUEGO
    
    if (tiempoPasado >= 15) {

        // cambiar estado
        estado = "postConducir";
        tiempoPost = 0;

        // Suma puntaje solo si NO chocó ningún semáforo
        if (puntajeConducir === 0) {
            puntajeTotal++;
        }

        return;  // <-- evita que siga ejecutando más lógica
    }
}

// === GRAFFITI ===
function iniciarGraffiti() {

    estado = "graffiti";
    palabraCompletada = false;
    

    duracionGraffiti = 20; // 
    tiempoInicioGraffiti = millis();

    let margen = 40;
    let imgX = margen + 20, imgY = margen + 60;
    let imgW = width - 2 * margen - 40, imgH = 400;

    graffitiConfig = {x: imgX, y: imgY, w: imgW, h: imgH};

    // Buffer visual (solo pared de fondo)
    paredBuffer = createGraphics(imgW, imgH);
    paredBuffer.image(paredGraffiti, 0, 0, imgW, imgH);

    // Letras con contador de clics
    letras = [];
    let palabra = "LIBERTAD";
    let letraW = imgW / palabra.length;
    let letraH = 200;
    for (let i = 0; i < palabra.length; i++) {
        letras.push({
            char: palabra[i],
            x: i * letraW,
            y: imgH / 2 - letraH / 2,
            w: letraW,
            h: letraH,
            nivel: 0,
            completa: false
        });
    }
}

function dibujarGraffiti() {

    image(fondoGraffiti, 0, 0, width, height);

    let margen = 40;
    fill(0, 160); noStroke();
    rect(margen, margen, width - 2 * margen, height - 2 * margen, 20);

    fill(255); 
    textAlign(CENTER, CENTER); 
    textSize(24);
    text("Haz click varias veces en cada letra para pintar la pared", width / 2, margen + 30);

    // Mostrar pared y aerosol
    image(paredBuffer, graffitiConfig.x, graffitiConfig.y);
    
   
    let aerosolSize = 48; // Tamaño nuevo
    image(aerosolImg, mouseX - aerosolSize/2, mouseY - aerosolSize/2, aerosolSize, aerosolSize);

    // Calcular tiempo
    let tiempoPasado = (millis() - tiempoInicioGraffiti) / 1000;
    
    //  MODIFICACIÓN 1: Usar duracionGraffiti (ahora 20)
    let tiempoRestante = max(0, duracionGraffiti - floor(tiempoPasado)); 

    // Dibujar letras
    let letraW = graffitiConfig.w / letras.length;
    let posY = graffitiConfig.h / 2;

    for (let i = 0; i < letras.length; i++) {
        let l = letras[i];
        let alpha = map(l.nivel, 0, 5, 50, 255);

        fill(255, 0, 0, alpha);
        if (l.nivel === 0) fill(255);

        if (l.completa) {
            stroke(0, 255, 0);
            strokeWeight(4);
        } else {
            noStroke();
        }

        textSize(72);
        text(l.char, graffitiConfig.x + i * letraW + letraW / 2, graffitiConfig.y + posY);
    }

    // Verificar si completó TODAS
    palabraCompletada = letras.every(l => l.completa);

    // === FINALIZAR POR COMPLETAR ===
    if (palabraCompletada) {
        estado = "postGraffiti";
        tiempoPost = 0;
        puntajeTotal++;   // SUMA SOLO SI COMPLETA ANTES DEL TIEMPO
        return;           // evita que siga evaluando tiempo
    }

    // === FINALIZAR POR TIEMPO ===
    if (tiempoRestante <= 0) {
        estado = "postGraffiti";
        tiempoPost = 0;
  
    }

   
    fill(255); 
    textSize(24); 
    textAlign(CENTER, CENTER);
    text(tiempoRestante + "s", width - 70, 40);
}



function manejarClickGraffiti() {
    let letraW = graffitiConfig.w / letras.length;
    let posY = graffitiConfig.h / 2;

    for (let i = 0; i < letras.length; i++) {
        let l = letras[i];

        if (mouseX >= graffitiConfig.x + i * letraW &&
            mouseX <= graffitiConfig.x + (i + 1) * letraW &&
            mouseY >= graffitiConfig.y + posY - 100 &&
            mouseY <= graffitiConfig.y + posY + 100) {

            l.nivel++;

            if (l.nivel >= 5) {
                l.completa = true;
            }
        }
    }

    palabraCompletada = letras.every(l => l.completa);
}



// === FIN  ===
function dibujarFin(){
    background(0);
    noFill();
    stroke(255);
    strokeWeight(4);
    rect(2, 2, width-4, height-4);

    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(36);

    let mensaje = "";
    if (puntajeTotal <= 2) {
        mensaje = "公民不合格\n\nCIUDADAN@ NO ADMISIBLE\n\nPuntaje obtenido: " + puntajeTotal + "/5";
    } 
    else if (puntajeTotal <= 4) {
        mensaje = "公民合格\n\nCIUDADAN@ ADMISIBLE\n\nPuntaje obtenido: " + puntajeTotal + "/5";
    } 
    else {
        mensaje = "模范公民\n\nCIUDADAN@ EJEMPLAR\n\nPuntaje obtenido: 5/5";
    }

    text(mensaje, width/2, height/2 - 40);
    
    //  BOTÓN DE RANKING
    let btnX = width/2 - 100;
    let btnY = height - 150;
    let btnW = 200;
    let btnH = 40;
    
    // Fondo Blanco para destacar
    noStroke(); 
    fill(255); 
    rect(btnX, btnY, btnW, btnH, 10);
    
    // Letra Negra
    fill(0);
    textSize(18);
    textAlign(CENTER, CENTER);
    text("VER RANKING", width/2, btnY + btnH/2);
}
// === DIBUJAR RANKING  ===
function dibujarRanking() {
    
    // Si el marco principal no existe, no dibujamos la tabla para evitar el error.
    if (!imgMarcoRanking || !imgEstrella) {
        fill(255, 100, 100);
        textSize(24);
        textAlign(CENTER, CENTER);
        text("ERROR: No se pudo cargar el marco del Ranking.", width / 2, height / 2);
        return;
    }
    
    // DIBUJAR TÍTULO
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(30);
    text("Tabla de posiciones/ 排行榜", width / 2, 65);

    // CONFIGURACIÓN DE MARCO Y TABLA 
    let marcoW = 900;
    let marcoH = 700;
    let marcoX = width / 2 - marcoW / 2;
    
    let marcoY = height / 2 - marcoH / 2 + 50; 
    
    let numFilas = 5;       
    let contentW = 350;     
    let contentX = width / 2 - contentW / 2; 
    let headerH = 40;       
    let rowH = 45;          
    
    let startY = marcoY + 100; 
    let endY = startY + headerH + numFilas * rowH;
    
    // DIBUJAR EL MARCO PNG (DRAGONES)
    image(imgMarcoRanking, marcoX, marcoY, marcoW, marcoH); 

    if (!rankingCargado) {
        textSize(24);
        fill(255);
        text("Cargando Ranking...", width / 2, height / 2);
    } else {
        //  Si rankingJugadores está vacío, mostramos un mensaje en lugar de fallar
        if (rankingJugadores.length === 0) {
            textSize(20);
            fill(255, 100, 100);
            text("No hay datos de ranking cargados. Intenta jugar una vez o verifica el servidor.", width / 2, startY + headerH + 50);
        }

        // DEFINICIÓN DE LÍNEAS DE COLUMNA
        let col1End = contentX + 60;      
        let col2End = contentX + 240;   
        let centroColumnaNombre = (col1End + col2End) / 2; 
        
        // DIBUJAR ENCABEZADOS 
        fill(255); 
        textSize(18);
        textAlign(CENTER, CENTER);
        
        let xPos = contentX + 30;         
        let xNombreHeader = centroColumnaNombre; 
        let xPuntos = contentX + 300; 
        
        text("POS", xPos, startY + headerH/2);
        text("NOMBRE", xNombreHeader, startY + headerH/2); 
        text("PUNTOS", xPuntos, startY + headerH/2); 
        
        // Líneas Verticales y Horizontal de la cuadrícula (Sutiles)
        stroke(255, 100);
        
        line(contentX, startY + headerH, contentX + contentW, startY + headerH);
        line(col1End, startY, col1End, endY);
        line(col2End, startY, col2End, endY);
        noStroke();


        // DIBUJAR DATOS Y ESTRELLAS
        for (let i = 0; i < min(numFilas, rankingJugadores.length); i++) {
            let jugador = rankingJugadores[i];
            let currentY = startY + headerH + i * rowH + rowH/2; 
            
            // --- ESTRELLAS CON ANIMACIÓN ---
            let starW = 25;
            let starH = 25;
            let starOffsetY = currentY - starH/2;

            image(imgEstrella, contentX - 30, starOffsetY + offsetAnimacion, starW, starH);
            image(imgEstrella, contentX + contentW + 5, starOffsetY - offsetAnimacion, starW, starH);


            // --- DATOS ---
            if (jugador.nombre === nombreJugador && jugador.puntos === puntajeTotal){
                 fill(255, 220, 0); 
            } else {
                 fill(255); 
            }
            
            textSize(16);
            
            //  Posición (Centrada)
            textAlign(CENTER, CENTER);
            text(`${i + 1}`, xPos, currentY); 
            
            //  Nombre (Centrado en su columna USANDO EL CENTRO CALCULADO)
            textAlign(CENTER, CENTER); 
            text(`${jugador.nombre}`, centroColumnaNombre, currentY); 
            
            // Puntos (Centrada)
            textAlign(CENTER, CENTER);
            text(`${jugador.puntos}`, xPuntos, currentY);
        }
        
        fill(255); 
    }
    
    // BOTÓN DE VOLVER
    let btnX = width/2 - 100, btnY = height - 80, btnW = 200, btnH = 40;
    
    noStroke(); 
    fill(255); 
    rect(btnX, btnY, btnW, btnH, 10);
    
    fill(0);
    textSize(18);
    textAlign(CENTER, CENTER); 
    text("VOLVER AL INICIO", width/2, btnY + btnH/2); 
}

//guardarPuntaje  
function guardarPuntaje(nombre, puntos) {
    let data = {
        nombre: nombre,
        puntos: puntos
    };
    
    let options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: `nombre=${encodeURIComponent(data.nombre)}&puntos=${data.puntos}`
    };

    //  Retornamos la promesa de fetch
    return fetch('guardar_puntaje.php', options)
        .then(response => response.json())
        .then(result => {
            console.log("Guardar Puntaje Resultado:", result);
            if(result.error) alert("Error al guardar el puntaje: " + result.error);
            return result; // Devolvemos el resultado
        })
        .catch(error => {
            console.error("Error al guardar el puntaje:", error);
            return { error: "Fallo en la conexión o en el servidor." };
        });
}

//  FUNCIÓN MODIFICADA
function loadRanking() {
    rankingCargado = false;
    fetch('tablajson.php') // Ruta de tu servicio PHP
        .then(response => response.json())
        .then(data => {
            if(data.error || data.length === 0){ 
                console.error("Error al cargar el ranking desde PHP. Usando MOCK data.");
                rankingJugadores = MOCK_RANKING_DATA; // Usar datos de prueba
            } else {
                rankingJugadores = data; // Guardar los datos de los jugadores
            }
            rankingCargado = true;
        })
        .catch(error => {
            console.error("Error al cargar el ranking:", error);
            rankingJugadores = MOCK_RANKING_DATA; 
            rankingCargado = true;
        });
} 