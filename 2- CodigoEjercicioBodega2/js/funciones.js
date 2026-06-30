window.addEventListener("load", inicio);

let sistema = new Sistema();

function inicio() {
    cargarDatosDePrueba();
    document.getElementById("idBoton").addEventListener("click", mostrarCatas);
	document.getElementById("idCompletos").addEventListener("click", mostrarCompletos);
	
}

function cargarDatosDePrueba() {
	let cata1 = new Cata("Tintos jóvenes", 10, "carne",15);
	let cata2 = new Cata("Reservas especiales", 8, "Carne", 2);
	let cata3 = new Cata("Blancos de verano", 12, "quesos",4);
	let cata4 = new Cata("Cata vegana", 6, "vegana",6);
	
	sistema.agregarCata(cata1);
	sistema.agregarCata(cata2);
	sistema.agregarCata(cata3);
	sistema.agregarCata(cata4);
}

function mostrarCatas() {
	// PARTE C2 
	// se pide:
	// mostrar en la lista los nombres de catas del tipo de comida 
	// indicado en idComida (ignorando mayusculas y minusculas). Utilizar el método
	// catasDeComida (de la parte C1).
	// Ademas cargar el parrafo idParrafo con la cantidad de catas mostrada.
	
	// CODIGO A COMPLETAR
	
}

function mostrarCompletos(){
	// PARTE D2 
	// se pide: 
	// mostrar con alert la lista de catas que tienen cantidad de inscriptos igual o 
	// superior al tope. Utilizar el método catasCompletas de Sistema.
	
	// CODIGO A COMPLETAR
	
}