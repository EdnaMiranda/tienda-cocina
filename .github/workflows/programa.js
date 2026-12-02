
//*** Declaracion del arreglo de precios de los productos. Cada elemento contiene un precio   
//*** Posición 0: Cubiertos = $249
//*** Posición 1: Juego de platos = $399
//*** Posición 2: Licuadora = $699
//*** Posición 3: Sartén = $349
//*** Posición 4: Juego de ollas = $899
let precios = [249, 399, 699, 349, 899];


//*** Declaracion del arreglo de nombres de los productos. Cada elemento contiene un nombre 
let productos = [
    "Cubiertos",
    "Juego de platos",
    "Licuadora",
    "Sartén",
    "Juego de ollas"
];


//*** Indentificador que se ha seleccionado un producto. false no está seleccionado. true está seleccionado
let seleccionados = [
    false,
    false,
    false,
    false,
    false
];


//*** Funcion de seleccion de productos. Recibe numero de producto (indice) y pregunta si esta seleccionado 
//*** Si el usuario ha selecciona el producto cambia el estado del producto de false a true y viceversa
function seleccionar(numero) {
    seleccionados[numero] = !seleccionados[numero];            //*** Recibe el numero del producto seleccionado (0, 1, ..)
    let boton = document.getElementById("boton" + numero);     //*** Obtiene el texto del estado del producto
    let estado = document.getElementById("estado" + numero);   //*** Obtiene el producto esta seleccionado
    if (seleccionados[numero] === true) {                      //*** Cambia el texto dentro del botón
        boton.textContent = "Seleccionado";                    //*** Agrega la clase CSS que cambia el botón a verde
        boton.classList.add("seleccionado");                   //*** Actualiza el boton seleccionar a seleccionado
        estado.textContent = "Producto seleccionado";
    }else{                                        //*** Si se oprimio por segunda vez se restaura el texto del botón a seleccionar
        boton.textContent = "Seleccionar";                     //*** Elimina la clase CSS para recuperar el color original
        boton.classList.remove("seleccionado");                //*** Actualiza el mensaje debajo del producto
        estado.textContent = "No seleccionado";
    }
}


//*** Funcion de calcula el monto de la compra. Se ejecuta cuando el usuario pulsa el botón "Comprar seleccionados"
function comprar() {
    let total = 0;                                            //*** Inicializa la variable importe
    let detalle = "";                                         //*** Inicializa el texto que se va a imprimir 
    for (let i = 0; i < precios.length; i++) {                //*** precios.length tiene la cantidad de productos desplegados
        if (seleccionados[i] === true) {                      //*** verifica por cada producto si fue seleccionado 
            total = total + precios[i];                       //*** suma el precio del producto si fue seleccionado
            detalle = detalle +  productos[i] + " - $" + precios[i] + " MXN\n";    //*** Agrega nombre y precio del producto en
                                                                                   //*** la ventana emergente
        }
    }
    if (detalle === "") {                                    //*** verifica si no se selecciono ningún producto
        alert("No has seleccionado ningún producto.");       //*** envia mensaje de que no se ha seleccionado un producto
                                                             //*** y se oprimio el boton seleccionar
    } else {                                                 //*** si se selecciono al menos un producto envia detalle de seleccion
        alert
            ("DETALLE DE LA COMPRA\n\n" +  detalle +  "\nTOTAL A PAGAR: $" + total +  " MXN" );
    }
}








