class Cata {
    constructor(nombre, tope, comida, cantidadInscriptos) {
        this.nombre=nombre;
        this.comida = comida;
        this.tope = tope;
        this.cantidadInscriptos = cantidadInscriptos;
    }
	toString() {
			return this.nombre;
	}
}

class Sistema {
    constructor() {
        this.listaCatas = [];
    }
	agregarCata(cata){
		this.listaCatas.push(cata);
	}

    catasDeComida(unaComida){
		// PARTE C1 
		// Recibe una comida y retorna la lista de catas de esa comida (ignorando
		// mayusculas/minusculas). 
	
		// CODIGO A COMPLETAR
	}
	

	catasCompletas(){ 
		// PARTE D1 
		// debe retornar la lista de catas cuya cantidad de inscriptos es igual
		// o supera a su tope, ordenada creciente por nombre.
		
		// CODIGO A COMPLETAR
	
	
	}
	
}