// Autores: Santiago Rodriguez - 376414 ||| Renzo Amestoy - 361801

// =====================================================
// MANEJO DE DIALOGS - INFLUENCERS
// =====================================================

// Botones del dialog de influencers
const dialogInfluencer = document.getElementById("dialog-influencer");
const btnAbrirInfluencer = document.getElementById("btn-abrir-influencer");
const btnCancelarInfluencer = document.getElementById("btn-cancelar-influencer");

// Abrir: limpio campos y muestro modal

btnAbrirInfluencer.addEventListener("click", function() {
    document.getElementById("nombre").value = "";
    document.getElementById("mail").value = "";
    document.getElementById("comision").value = "";
    dialogInfluencer.showModal();
});

// Cancelar: cierro el modal
btnCancelarInfluencer.addEventListener("click", function() {
    dialogInfluencer.close();
});

// =====================================================
// MANEJO DE DIALOGS - ARTÍCULOS
// =====================================================

const dialogArticulo = document.getElementById("dialog-articulo");
const btnAbrirArticulo = document.getElementById("btn-abrir-articulo");
const btnCancelarArticulo = document.getElementById("btn-cancelar-articulo");

// Abrir: limpio campos y muestro modal
btnAbrirArticulo.addEventListener("click", function() {
    document.getElementById("codigo").value = "";
    document.getElementById("descripcion").value = "";
    document.getElementById("precio").value = "";
    dialogArticulo.showModal();
});

// Cancelar: cierro el modal
btnCancelarArticulo.addEventListener("click", function() {
    dialogArticulo.close();
});

// =====================================================
// MANEJO DE DIALOGS - VENTAS
// =====================================================

// Botones del dialog de ventas
const dialogVentas = document.getElementById("dialog-venta");
const btnAbrirVentas = document.getElementById("btn-abrir-venta");
const btnCancelarVentas = document.getElementById("btn-cancelar-venta");

// Abrir: valido que haya datos, pueblo selects y muestro modal
btnAbrirVentas.addEventListener("click", function() {

    if (sistema.articulos.length === 0 || sistema.influencers.length === 0) {
        alert("Debe haber artículos e influencers registrados para agregar una venta.");
        return;
    }

    // Pueblo el select de artículos
    const selectArticulo = document.getElementById("articulo");
    selectArticulo.innerHTML = "";

    sistema.articulos.forEach(function(art) {
        const option = document.createElement("option");
        option.value = art.codigo;
        option.text = art.codigo;
        selectArticulo.appendChild(option);
    });

    // Pueblo el select de influencers (value = mail porque es único)
    const selectInfluencer = document.getElementById("influencer");
    selectInfluencer.innerHTML = "";

    sistema.influencers.forEach(function(inf) {
        const option = document.createElement("option");
        option.value = inf.mail;   // identificador único del influencer
        option.text = inf.nombre;  // muestro el nombre para que sea legible
        selectInfluencer.appendChild(option);
    });

    // Muestro el número de la próxima venta
    document.getElementById("nro-venta").textContent = "Número " + sistema.contadorVentas;

    document.getElementById("cantidad").value = "";
    dialogVentas.showModal();
});

// Cancelar: cierro el modal
btnCancelarVentas.addEventListener("click", function() {
    dialogVentas.close();
});

// =====================================================
// ALTA DE INFLUENCER
// =====================================================

const btnConfirmarInfluencer = document.getElementById("btn-agregar-influencer");

btnConfirmarInfluencer.addEventListener("click", function() {

    // Leo y limpio espacios de los campos ingresados
    let nombre = document.getElementById("nombre").value.trim();
    let mail = document.getElementById("mail").value.trim();
    let comision = document.getElementById("comision").value.trim();

    // Validación 1: todos los campos son obligatorios
    if (nombre === "" || mail === "" || comision === "") {
        alert("Todos los campos son obligatorios");
        return;
    }

    // Validación 2: la comisión no puede ser negativa
    if (parseFloat(comision) < 0) {
        alert("La comisión no puede ser negativa");
        return;
    }
    
    // Validación 3: el mail es el identificador único, no puede repetirse
    let mailExiste = false;
    for (let i = 0; i < sistema.influencers.length; i++) {
        if (sistema.influencers[i].mail === mail) {
            mailExiste = true;
        }
    }
    if (mailExiste) {
        alert("Ya existe un influencer con ese mail");
        return;
    }

    // Creo el objeto y lo agrego al sistema
    let nuevo = new Influencer(nombre, mail, comision);
    sistema.influencers.push(nuevo);

    // Cierro el modal y actualizo la tabla
    dialogInfluencer.close();
    renderInfluencers();
});

// =====================================================
// RENDER - INFLUENCERS
// =====================================================

function renderInfluencers() {
    const tbody = document.getElementById("tbody-influencers");

    // Borro todo
    tbody.innerHTML = "";

    // Ordeno por nombre asc o desc según la variable global
    sistema.influencers.sort(function(a, b) {
        let nombreA = a.nombre.toLowerCase();
        let nombreB = b.nombre.toLowerCase();

        if (ordenInfluencers === "asc") {
            if (nombreA > nombreB) {
                return 1;
            } else {
                return -1;
            }
        } else {
            if (nombreB > nombreA) {
                return 1;
            } else {
                return -1;
            }
        }
    });

    // ── PASO 1: calcular métricas por influencer ──
    let datos = {};

    for (let i = 0; i < sistema.influencers.length; i++) {
        datos[sistema.influencers[i].mail] = {
            totalCobrar: 0,
            ventaMasCara: 0,
            cantVentas: 0
        };
    }

    // Recorro ventas y acumulo datos
    for (let i = 0; i < sistema.ventas.length; i++) {
        let venta = sistema.ventas[i];

        // Busco artículo e influencer de la venta
        let articulo = null;
        for (let j = 0; j < sistema.articulos.length; j++) {
            if (sistema.articulos[j].codigo === venta.articuloCodigo) {
                articulo = sistema.articulos[j];
            }
        }

        let influencer = null;
        for (let j = 0; j < sistema.influencers.length; j++) {
            if (sistema.influencers[j].mail === venta.influencerMail) {
                influencer = sistema.influencers[j];
            }
        }

        // Si no encuentro alguno, salteo
        if (articulo === null || influencer === null) continue;

        let montoVenta = articulo.precio * venta.cantidad;
        let comisionVenta = montoVenta * influencer.comision / 100;

        datos[venta.influencerMail].totalCobrar += comisionVenta;
        datos[venta.influencerMail].cantVentas++;

        if (montoVenta > datos[venta.influencerMail].ventaMasCara) {
            datos[venta.influencerMail].ventaMasCara = montoVenta;
        }
    }

    // ── PASO 2: máximos globales para las medallas ──
    let maxCobra     = 0;
    let maxVentaCara = 0;

    for (let i = 0; i < sistema.influencers.length; i++) {
        let d = datos[sistema.influencers[i].mail];
        if (d.totalCobrar  > maxCobra)     maxCobra     = d.totalCobrar;
        if (d.ventaMasCara > maxVentaCara) maxVentaCara = d.ventaMasCara;
    }

    // ── PASO 3: renderizo una fila por influencer ──
    for (let i = 0; i < sistema.influencers.length; i++) {
        let inf = sistema.influencers[i];
        let d   = datos[inf.mail];

        let etiquetas = "";
        
        if (maxCobra > 0     && d.totalCobrar  === maxCobra) {     
            etiquetas += "🔥";
        }
        if (d.cantVentas === 0) {                                   
            etiquetas += "🧊";
        }
        if (maxVentaCara > 0 && d.ventaMasCara === maxVentaCara) {
            etiquetas += "🟢";
        }
        
        let fila = document.createElement("tr");
        fila.innerHTML =
            "<td>" + inf.nombre   + "</td>" +
            "<td>" + inf.mail     + "</td>" +
            "<td>" + inf.comision + "%</td>" +
            "<td>$" + d.totalCobrar.toFixed(2) + "</td>" +
            "<td>" + etiquetas    + "</td>" +
            "<td><button type='button' class='btn-tabla'>Ventas</button></td>";

        tbody.appendChild(fila);

        // Capturo mail y comisión en variables locales para el closure del botón
        let mailActual = inf.mail;
        let comisionActual = inf.comision;

        let btnVentas = fila.querySelector(".btn-tabla");

        // Botón Ventas: muestro detalle en alert
        btnVentas.addEventListener("click", function() {

            // Filtro ventas de este influencer
            let ventasDelInfluencer = [];
            for (let j = 0; j < sistema.ventas.length; j++) {
                if (sistema.ventas[j].influencerMail === mailActual) {
                    ventasDelInfluencer.push(sistema.ventas[j]);
                }
            }

            if (ventasDelInfluencer.length === 0) {
                alert("Este influencer no tiene ventas registradas.");
                return;
            }

            // Ordeno por número creciente
            ventasDelInfluencer.sort(function(a, b) {
                if (a.numero > b.numero) {
                    return 1;
                } else {
                    return -1;
                }
            });

            let texto = "Ventas:\n";

            for (let j = 0; j < ventasDelInfluencer.length; j++) {
                let venta = ventasDelInfluencer[j];

                // Busco precio del artículo
                let precioArticulo = 0;
                for (let k = 0; k < sistema.articulos.length; k++) {
                    if (sistema.articulos[k].codigo === venta.articuloCodigo) {
                        precioArticulo = sistema.articulos[k].precio;
                    }
                }

                let total = venta.cantidad * precioArticulo;
                let comision = total * comisionActual / 100;

                texto = texto + "Nro " + venta.numero +
                        " → " + venta.cantidad +
                        " → " + venta.articuloCodigo +
                        " → $" + precioArticulo + "c/u" +
                        " Total $" + total.toFixed(2) +
                        " → Comisión: $" + comision.toFixed(2) + "\n";
            }

            alert(texto);
        });
    }
}


// =====================================================
// ALTA DE VENTA
// =====================================================

const btnConfirmarVenta = document.getElementById("btn-agregar-venta");

btnConfirmarVenta.addEventListener("click", function() {

    // Mapeo el valor numérico del select al texto completo
    const medios     = ["1-Instagram", "2-YouTube", "3-X", "4-TikTok", "5-Facebook", "6-Otras"];
    const medioValor = document.getElementById("medio").value;
    const medioTexto = medios[medioValor - 1];

    let articuloCodigo = document.getElementById("articulo").value;
    let cantidad       = document.getElementById("cantidad").value.trim();
    let influencerMail = document.getElementById("influencer").value;

    // Cantidad obligatoria y mayor a 0
    if (cantidad === "" || parseInt(cantidad) < 1) {
        alert("La cantidad debe ser mayor a 0");
        return;
    }

    let nueva = new Venta(sistema.contadorVentas, articuloCodigo, cantidad, influencerMail, medioTexto);
    sistema.ventas.push(nueva);

    sistema.contadorVentas++;       // nunca decrece aunque se eliminen ventas

    dialogVentas.close();

    renderVentas();
    renderInfluencers();  
    renderArticulos();    
    renderGrafico();      
});

// =====================================================
// RENDER - VENTAS
// =====================================================

function renderVentas() {
    const tbody = document.getElementById("tbody-ventas");
    tbody.innerHTML = "";

    // Ordenar por número de venta antes de renderizar
    sistema.ventas.sort(function(a, b) {
        if (a.numero > b.numero) {
            return 1;
        } else {
            return -1;
        }
    });

    for (let i = 0; i < sistema.ventas.length; i++) {

        let venta = sistema.ventas[i];

        // La venta guarda el mail, pero la tabla muestra el nombre
        let nombreInfluencer = "";
        for (let j = 0; j < sistema.influencers.length; j++) {
            if (sistema.influencers[j].mail === venta.influencerMail) {
                nombreInfluencer = sistema.influencers[j].nombre;
            }
        }

        let fila = document.createElement("tr");
        fila.innerHTML =
            "<td>" + venta.numero         + "</td>" +
            "<td>" + venta.articuloCodigo + "</td>" +
            "<td>" + nombreInfluencer     + "</td>" +
            "<td>" + venta.cantidad       + "</td>" +
            "<td>" + venta.medio          + "</td>" +
            "<td><button type='button' class='btn-eliminar'>❌</button></td>";

        tbody.appendChild(fila);

        // Variable local para capturar el índice correcto en el closure
        let indice = i;

        let btnEliminar = fila.querySelector(".btn-eliminar");

        btnEliminar.addEventListener("click", function() {

            let confirmar = confirm("¿Estás seguro de que querés eliminar esta venta?");

            if (confirmar) {
                sistema.ventas.splice(indice, 1);
                renderVentas();
                renderInfluencers();
                renderArticulos();
                renderGrafico();
            }
        });
    }
}

// =====================================================
// ALTA DE ARTÍCULO
// =====================================================

const btnConfirmarArticulo = document.getElementById("btn-agregar-articulo");

btnConfirmarArticulo.addEventListener("click", function() {

    let codigo      = document.getElementById("codigo").value.trim();
    let descripcion = document.getElementById("descripcion").value.trim();
    let precio      = document.getElementById("precio").value.trim();

    // Campos obligatorios
    if (codigo === "" || descripcion === "" || precio === "") {
        alert("Todos los campos son obligatorios");
        return;
    }

    // Precio positivo
    if (isNaN(parseFloat(precio)) || parseFloat(precio) <= 0) {
        alert("El precio debe ser un número mayor a 0");
        return;
    }

    // Código único
    let codigoExiste = false;
    for (let i = 0; i < sistema.articulos.length; i++) {
        if (sistema.articulos[i].codigo === codigo) {
            codigoExiste = true;
        }
    }
    if (codigoExiste) {
        alert("Ya existe un artículo con ese código");
        return;
    }

    let nuevo = new Articulo(codigo, descripcion, precio);
    sistema.articulos.push(nuevo);

    dialogArticulo.close();
    renderArticulos();
});

// =====================================================
// RENDER - ARTÍCULOS
// =====================================================

function renderArticulos() {
    const tbody = document.getElementById("tbody-articulos");
    tbody.innerHTML = "";

    sistema.articulos.sort(function(a, b) {
        let codigoA = a.codigo.toLowerCase();
        let codigoB = b.codigo.toLowerCase();

        if (ordenArticulos === "asc") {
            if (codigoA > codigoB) {
                return 1;
            } else {
                return -1;
            }
        } else {
            if (codigoB > codigoA) {
                return 1;
            } else {
                return -1;
            }
        }
    });

    // ── PASO 1: contar unidades vendidas por artículo ──
    let unidades = {};

    for (let i = 0; i < sistema.articulos.length; i++) {
        unidades[sistema.articulos[i].codigo] = 0;
    }

    for (let i = 0; i < sistema.ventas.length; i++) {
        let codigo = sistema.ventas[i].articuloCodigo;
        if (unidades[codigo] !== undefined) {
            unidades[codigo] += sistema.ventas[i].cantidad;
        }
    }

    // ── PASO 2: encontrar el máximo de unidades vendidas ──
    let maxUnidades = 0;

    for (let i = 0; i < sistema.articulos.length; i++) {
        if (unidades[sistema.articulos[i].codigo] > maxUnidades) {
            maxUnidades = unidades[sistema.articulos[i].codigo];
        }
    }

    // ── PASO 3: renderizar con medalla si corresponde ──
    for (let i = 0; i < sistema.articulos.length; i++) {
        let art = sistema.articulos[i];

        let medalla = "";
        if (maxUnidades > 0 && unidades[art.codigo] === maxUnidades) {
            medalla = " ⭐";
        }

        let fila = document.createElement("tr");
        fila.innerHTML =
            "<td>" + art.codigo + medalla + "</td>" +
            "<td>" + art.descripcion      + "</td>" +
            "<td>$" + art.precio.toFixed(2)          + "</td>";

        tbody.appendChild(fila);
    }
}

// =====================================================
// ORDENAR TABLA - INFLUENCERS
// =====================================================


let ordenInfluencers = "asc";

const btnOrdenInfluencers = document.getElementById("btn-orden-influencers");

btnOrdenInfluencers.addEventListener("click", function() {
    if (ordenInfluencers === "asc") {
        ordenInfluencers = "desc";
    } else {
        ordenInfluencers = "asc";
    }

    renderInfluencers();
});

// =====================================================
// ORDENAR TABLA - ARTICULOS
// =====================================================

let ordenArticulos = "asc";

const btnOrdenArticulos = document.getElementById("btn-orden-articulos");
btnOrdenArticulos.addEventListener("click", function() {
    if (ordenArticulos === "asc") {
        ordenArticulos = "desc";
    } else {
        ordenArticulos = "asc";
    }
    renderArticulos();
});

// =====================================================
// GRÁFICO DE BURBUJAS
// =====================================================

// 6 burbujas, tamaño proporcional a lo vendido.

function renderGrafico() {
    const canvas = document.getElementById("grafico-burbujas");
    const ctx = canvas.getContext("2d");

    const width  = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const mediosTextos = ["1-Instagram", "2-YouTube", "3-X", "4-TikTok", "5-Facebook", "6-Otras"];
    const colores      = ["#c2185b", "#d32f2f", "#455a64", "#0097a7", "#1565c0", "#757575"];
    const labels       = ["1 - Instagram", "2 - YouTube", "3 - X", "4 - TikTok", "5 - Facebook", "6 - Otras"];

    // ── PASO 1: sumo total vendido por red social ──
    let totales = [0, 0, 0, 0, 0, 0];

    for (let i = 0; i < sistema.ventas.length; i++) {
        let venta = sistema.ventas[i];

        let articulo = null;
        for (let j = 0; j < sistema.articulos.length; j++) {
            if (sistema.articulos[j].codigo === venta.articuloCodigo) {
                articulo = sistema.articulos[j];
            }
        }

        if (articulo === null) continue;

        let monto = articulo.precio * venta.cantidad;

        let idx = mediosTextos.indexOf(venta.medio);
        if (idx !== -1) {
            totales[idx] += monto;
        }
    }

    // ── PASO 2: calculo radios (mínimo 10% del máximo, máximo 100%) ──
    let maxTotal = 0;
    let minTotal = Infinity;

    for (let i = 0; i < 6; i++) {
        if (totales[i] > maxTotal) maxTotal = totales[i];
        if (totales[i] < minTotal) minTotal = totales[i];
    }

    const maxRadio = 60;
    const minRadio = maxRadio * 0.10;

    let radios = [];
    for (let i = 0; i < 6; i++) {
        let radio;

        if (maxTotal === 0) {
            radio = minRadio;       // sin ventas: todas mínimas
        } else if (maxTotal === minTotal) {
            radio = maxRadio;       // todos iguales: todas al máximo
        } else {
            radio = minRadio + (totales[i] - minTotal) / (maxTotal - minTotal) * (maxRadio - minRadio);
        }

        radios.push(radio);
    }

    // ── PASO 3: dibujo las 6 burbujas ──
    const colWidth = width / 6;
    const centroY  = 85;

    for (let i = 0; i < 6; i++) {
        let cx = colWidth * i + colWidth / 2;
        let cy = centroY;
        let r  = radios[i];

        // Círculo
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, 2 * Math.PI);
        ctx.fillStyle = colores[i];
        ctx.fill();

        // Monto dentro del círculo
        ctx.fillStyle = "black";
        ctx.font = "bold 11px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("$" + totales[i], cx, cy);

        // Etiqueta debajo
        ctx.fillStyle = "#333333";
        ctx.font = "11px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(labels[i], cx, centroY + maxRadio + 8);
    }
}