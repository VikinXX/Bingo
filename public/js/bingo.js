var numerosSalidos = [];
var carton = [];
var ultimoNumeroSacado = null;
var todosLosCartones = {
    // j1: [[1,null,23,34,null,null,67,null,89], [2,13,24,35,46,57,68,79,80], [3,14,25,36,47,58,69,70,81]],
    //j2: ...
};
var todosLosCartonesSinNull = {

};
var partidaTerminada = false;

var lineaCantada = false;

function sacarNumero(){
    let num = Math.floor(Math.random() * 90) + 1;

    while(numerosSalidos.includes(num)){
        num = Math.floor(Math.random() * 90) + 1;
    }

    numerosSalidos.push(num);
    ultimoNumeroSacado = num;

    const bolas = document.getElementById("bolas");
    const nuevaBola = document.createElement("div");
    const bolaInterior = document.createElement("div");
    bolaInterior.className = "bola-interior";
    nuevaBola.className = "bola";
    bolaInterior.innerText = num;
    nuevaBola.appendChild(bolaInterior);
    bolas.appendChild(nuevaBola);

    comprobarLinea();
    comprobarCartones();
    comprobarGanador();
}

function comprobarCartones(){
    const numeros = document.getElementsByClassName(ultimoNumeroSacado);
    Array.from(numeros).forEach(numero => {
        numero.className = "tocado";
    });
}

function comprobarGanador(){
    let banderaGanador = false;

    for(const [nombre, carton] of Object.entries(todosLosCartonesSinNull)){
        let ganador = true;
        for(let i = 0 ; i < carton.length ; i++){
            if(!numerosSalidos.includes(carton[i])){
                ganador = false;
            }
            if(!ganador){
                break;
            }
            
        }
        if(ganador){
            banderaGanador = true;
            alert("¡Tenemos un ganador! Felicidades " + nombre);
            
        }
        
    }
    if(banderaGanador){
        partidaTerminada = true;
        document.getElementById("boton").onclick = reiniciar;
        document.getElementById("boton").innerText = "Reiniciar";
    }
}

function getNumerosDeCarton(carton){
    let numeros = [];
    for(let i = 0 ; i < carton.length ; i++){
        for(let j = 0 ; j < carton[i].length ; j++){
            if(carton[i][j] !== null){
                numeros.push(carton[i][j]);
            }
        }
    }
    return numeros;
}

function getArray3x9(array9x3){
    let array3x9 = [];

    for( let i = 0; i < 3 ; i++){
        array3x9[i] = [];

        for( let j = 0 ; j < array9x3.length ; j++){
            array3x9[i].push(array9x3[j][i]);

        }
    }
    return array3x9;
}

function ordenarCadaColumna(carton){
    for(let i = 0 ; i < carton.length ; i++){

        let min = 100;
        let index1 = 10;

        for(let j = 0 ; j < carton[i].length - 1 ; j++){
            
            if(carton[i][j] !== null){

                if(min < carton[i][j]){

                    if(index1 < j){
                        carton[i][index1] = carton[i][j];
                        carton[i][j] = min;

                    }

                    min = carton[i][j];
                    index1 = j;

                }
            }
        }
    }
    return carton;
}

function comprobarLinea(){

    if(lineaCantada){
        return false;
    }
    let lineaC = false;
    let linea;
    for(const [nombre, carton] of Object.entries(todosLosCartones)){
        
        for(let i = 0 ; i < carton.length ; i++){

            linea = true;
            for( let j = 0 ; j < carton[i].length ; j++){

                if(carton[i][j] != null){
                    console.log(carton[i][j]);
                    
                    if(!numerosSalidos.includes(carton[i][j])){
                        linea = false;
                    }
                }
            }
            if(linea){
                lineaC = true;
                alert("¡Tenemos la línea! Felicidades " + nombre);
            }
        }
    }
    if(lineaC){
        lineaCantada = true;
    }
}

function generarCartones2(){
    const form = document.getElementById("formulario");

    form.addEventListener("submit", function(event){
        event.preventDefault();
        const nombres = document.getElementById("nombres").value.split(",");

        nombres.forEach(nombre => {
            let nuevoCarton = [];
            var limiteDeNumeros = [2, 2, 2, 2, 2, 2, 2, 2, 1];


            // Numero para controlar las decenas 10, 20, 30, ...
            var numControl = 1;
            for(let i = numControl ; i < 90 ; i += 10){
                if(i > 80){
                    i++;
                }
                debugger;
                let arrayColumna = [];
                // Esto da un numero del 1 al 9
                let limiteActual = Math.floor(Math.random() * (limiteDeNumeros.length + 1));
                console.log(limiteDeNumeros);
                let numColumna;
                if(limiteDeNumeros.length === 1){
                    numColumna = limiteDeNumeros[0];
                }else{
                    // Esto coge el numero de la columna
                    numColumna = limiteDeNumeros[limiteActual - 1];
                }
                
                // Elimina el numero de la columna para que no se repita
                limiteDeNumeros.splice(limiteActual - 1, 1);

                console.log(limiteDeNumeros);
                

                for(let j = 3 ; j > 0 ; j--){
                    if(numColumna <= 0){
                        arrayColumna.push(null);
                    }else{
                        if(Math.floor(Math.random() * 2) === 0 && numColumna < j){
                            arrayColumna.push(null);
                            
                        }else{
                            let num = Math.floor(Math.random() * (10)) + i;

                            while(nuevoCarton.includes(num)){
                                num = Math.floor(Math.random() * (10)) + i;
                            }

                            arrayColumna.push(num);
                            numColumna--;
                        }
                        
                    }

                    
                }
                //arrayColumna = ordenarCadaColumna(arrayColumna);

                nuevoCarton.push(arrayColumna);
                if(i < 10){
                    i--;
                }
            }
            nuevoCarton = ordenarCadaColumna(nuevoCarton);
            console.log(nuevoCarton);
            
            nuevoCarton = getArray3x9(nuevoCarton);
            console.log(nuevoCarton);
            
            todosLosCartonesSinNull[nombre.trim()] = getNumerosDeCarton(nuevoCarton);
            todosLosCartones[nombre.trim()] = nuevoCarton;

            const divCarton = document.createElement("div");
            divCarton.className = "carton";
            let construccionDivs = "";
            //for(let i = 0; nuevoCarton.length ; i++){
            //    for( let j = 0 ; j < nuevoCarton[i].length ; j++){
            //        if(nuevoCarton[i][j] === null){
//
            //        }else{
            //            construccionDivs += "<div class='numero " + nuevoCarton[i][j] + "'>" + nuevoCarton[i][j] + "</div>";
//
            //        }
            //    }
            //}

            //for(let i = 0; i < 3 ; i++){
            //    for( let j = 0 ; j < nuevoCarton.length ; j++){
            //        if(nuevoCarton[j][i] === null){
            //            construccionDivs += "<div class='numero'>X</div>";
//
            //        }else{
            //            construccionDivs += "<div class='numero " + nuevoCarton[j][i] + "'>" + nuevoCarton[j][i] + "</div>";
//
            //        }
            //    }
            //}

            for( let i = 0 ; i < nuevoCarton.length ; i++){

                for( let j = 0 ; j < nuevoCarton[i].length ; j++){
                    if(nuevoCarton[i][j] === null){
                        construccionDivs += "<div class='numero tocado'>X</div>";

                    }else{
                        construccionDivs += "<div class='numero " + nuevoCarton[i][j] + "'>" + nuevoCarton[i][j] + "</div>";

                    }
                }
            }
            
            
            divCarton.innerHTML = "<h3>" + nombre.trim() + "</h3><div class='numeros'>" + construccionDivs + "</div>";

            document.getElementById("cartones").appendChild(divCarton);
            
        });

    });

    document.getElementById("form").style.display = "none";
    document.getElementById("bingo").style.display = "block";
}

function generarCartones(){
    const form = document.getElementById("formulario");

    form.addEventListener("submit", function(event){
        event.preventDefault();
        const nombres = document.getElementById("nombres").value.split(",");

        nombres.forEach(nombre => {
            let nuevoCarton = [];
            let limiteDeNumeros = [2, 2, 2, 2, 2, 2, 2, 2, 1]; // números por columna

            // Generar 9 columnas (una por cada decena)
            for(let columna = 0; columna < 9; columna++){
                let arrayColumna = [];
                
                // Obtener cuántos números debe tener esta columna
                let limiteActual = Math.floor(Math.random() * limiteDeNumeros.length);
                let numColumna = limiteDeNumeros[limiteActual];
                limiteDeNumeros.splice(limiteActual, 1);

                // Calcular el rango de números para esta columna
                let min = columna * 10 + (columna === 0 ? 1 : 0); // Primera columna: 1-9, resto: 10-19, 20-29...
                let max = columna === 8 ? 90 : (columna + 1) * 10 - 1; // Última columna llega a 90

                // Array con todos los números posibles de esta columna
                let numerosDisponibles = [];
                for(let n = min; n <= max; n++){
                    numerosDisponibles.push(n);
                }

                // Generar 3 posiciones (algunas con números, otras null)
                let numerosColocados = 0;
                for(let fila = 0; fila < 3; fila++){
                    if(numerosColocados >= numColumna){
                        // Ya pusimos todos los números necesarios
                        arrayColumna.push(null);
                    } else if(numColumna - numerosColocados >= 3 - fila){
                        // Tenemos que poner número sí o sí (quedan más números que espacios)
                        let indexRandom = Math.floor(Math.random() * numerosDisponibles.length);
                        arrayColumna.push(numerosDisponibles[indexRandom]);
                        numerosDisponibles.splice(indexRandom, 1);
                        numerosColocados++;
                    } else {
                        // Podemos elegir: número o null
                        if(Math.random() < 0.5){
                            arrayColumna.push(null);
                        } else {
                            let indexRandom = Math.floor(Math.random() * numerosDisponibles.length);
                            arrayColumna.push(numerosDisponibles[indexRandom]);
                            numerosDisponibles.splice(indexRandom, 1);
                            numerosColocados++;
                        }
                    }
                }

                // Ordenar los números de la columna (dejando nulls en su lugar)
                arrayColumna = ordenarColumna(arrayColumna);
                nuevoCarton.push(arrayColumna);
            }

            // Convertir de 9x3 a 3x9
            nuevoCarton = getArray3x9(nuevoCarton);
            
            todosLosCartonesSinNull[nombre.trim()] = getNumerosDeCarton(nuevoCarton);
            todosLosCartones[nombre.trim()] = nuevoCarton;

            // Crear el HTML del cartón
            const divCarton = document.createElement("div");
            divCarton.className = "carton";
            let construccionDivs = "";

            for(let i = 0; i < nuevoCarton.length; i++){
                for(let j = 0; j < nuevoCarton[i].length; j++){
                    if(nuevoCarton[i][j] === null){
                        construccionDivs += "<div class='numero x'>X</div>";
                    } else {
                        construccionDivs += "<div class='numero " + nuevoCarton[i][j] + "'>" + nuevoCarton[i][j] + "</div>";
                    }
                }
            }
            
            divCarton.innerHTML = "<h3>" + nombre.trim() + "</h3><div class='numeros'>" + construccionDivs + "</div>";
            document.getElementById("cartones").appendChild(divCarton);
        });

        document.getElementById("form").style.display = "none";
        document.getElementById("bingo").style.display = "block";
    });
}

// Función auxiliar para ordenar una columna
function ordenarColumna(columna){
    let numeros = columna.filter(n => n !== null).sort((a, b) => a - b);
    return columna.map(valor => valor === null ? null : numeros.shift());
}

//function reiniciar(){
//    location.reload();
//}

function reiniciar(){
    
    numerosSalidos = [];
    carton = [];
    ultimoNumeroSacado = null;
    todosLosCartones = {
        // j1: [[1,null,23,34,null,null,67,null,89], [2,13,24,35,46,57,68,79,80], [3,14,25,36,47,58,69,70,81]],
        //j2: ...
    };
    todosLosCartonesSinNull = {

    };
    partidaTerminada = false;

    lineaCantada = false;
    console.log(numerosSalidos, carton, ultimoNumeroSacado, todosLosCartones, todosLosCartonesSinNull, partidaTerminada, lineaCantada);
    
    document.getElementById("bolas").replaceChildren();
    cartones = document.getElementById("cartones").replaceChildren();
    console.log(cartones);
    
    document.getElementById("boton").onclick = sacarNumero;
    document.getElementById("boton").innerText = "Sacar número";

    document.getElementById("form").style.display = "block";
    document.getElementById("bingo").style.display = "none";
}