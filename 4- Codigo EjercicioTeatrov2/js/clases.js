// TEATRO

// PARTE E: COMPLETAR NOMBRE Y NUMERO DE ESTUDIANTE

class Obra {

	// PARTE C2: Anotar el constructor de la clase Obra, 
	// recibe por parametros el nombre, meses en cartel y el total de personas que la vieron
	// completar aqui el codigo pedido
	
	
}
class Sistema {
	// PARTE C1: agregar constructor, que lleva lista de obras
	// completar aqui el codigo pedido




	// PARTE C3
	mejores(valor){
	// El metodo mejores recibe un valor y 	
	// retorna una lista de las obras cuya relacion total/meses es mayor al valor
	// La lista debe estar ordenada por nombre creciente
	// completar aqui el codigo pedido	
	
	}
	
	agregarObra(obra){
		this.listaObras.push(obra);
	}
	
	misterio(palabra){
	// PARTE d1: dado este codigo misterio que recibe una palabra, 
	// indicar en cada comentario si es Verdadero o Falso  (dejar solo
	// la opcion correcta en cada uno)
	
	//1. El código recorre todas las obras de listaObras.  VERDADERO FALSO	
	//2. El método devuelve todas las obras cuyo nombre contiene exclusivamente "palabra". VERDADERO FALSO
	//3. La variable max va guardando el mayor valor de total encontrado entre las obras consideradas. VERDADERO FALSO
	//4. Si una obra tiene un total mayor que max, se reinicia el array res dejando solamente esa obra. VERDADERO FALSO
	//5. Si una obra tiene el mismo total que el máximo actual, se agrega al array res. VERDADERO FALSO
	//6. El método devuelve siempre una única obra. VERDADERO FALSO
	//7. Si ninguna obra contiene palabra, el método devuelve un array vacío. VERDADERO FALSO
			
		let res = [];
		let max = -1;
		for (let i =0; i < this.listaObras.length;i++){
			let obra = this.listaObras[i];
			if (obra.nombre.includes(palabra)){
				if (obra.total>max){  // total refiere al total de espectadores
					max = obra.total;
					res = [obra];
				}	
				else{
					if(obra.total==max){
						res.push(obra);
					}	
				}
			}	
		}	
		return res;
	}	


	agregarNuevo(obra){
		// PARTE D2: este método intenta verificar que si ya hay una obra del mismo nombre no permite agregarla
		// En otro caso, la agrega a la lista de obras. Debe retornar true si la puedo agregar o false en otro caso
		// Indicar todos los errores indicando el numero de linea, el error y la correccion.
		// ej. en la linea 6 "elze" está mal escrito, debe ser "else"
		
		let puedo = true;  						// linea 1
		for (let elem in listaObras){			// linea 2
			if (elem.nombre==obra.nombre){		// linea 3
				puedo = false;					// linea 4
			}									// linea 5
			elze{								// linea 6
				puedo = true;					// linea 7
			}									// linea 8
			if (puedo=true){					// linea 9
				this.listaObras.push(obra);		// linea 10	
			}									// linea 11
		}										// linea 12
												// linea 13
	}											// linea 14

		
}		


