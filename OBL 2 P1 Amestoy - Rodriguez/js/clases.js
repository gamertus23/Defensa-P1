// Autores: Santiago Rodriguez - 376414 ||| Renzo Amestoy - 361801

class Sistema {
    constructor() {
        this.influencers = [];
        this.articulos = [];
        this.ventas = [];
        this.contadorVentas = 1;
    }
}

class Influencer {
    constructor(nombre, mail, comision) {
        this.nombre = nombre;
        this.mail = mail;
        this.comision = parseFloat(comision);
    }
}

class Articulo {
    constructor(codigo, descripcion, precio) {
        this.codigo = codigo;
        this.descripcion = descripcion;
        this.precio = parseFloat(precio);
    }
}

class Venta {
    constructor(numero, articuloCodigo, cantidad, influencerMail, medio) {
        this.numero = numero;
        this.articuloCodigo = articuloCodigo;
        this.cantidad = parseInt(cantidad);
        this.influencerMail = influencerMail;
        this.medio = medio;
    }
}

const sistema = new Sistema();