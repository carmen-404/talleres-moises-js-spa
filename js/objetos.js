"use strict";

// =================== EJEMPLO DEL PROFEDOR CON TIENDA COMPONENTES ===================

// class Tipo {
//   #idtipo;
//   #tipo;
//   #descripcion;
//   constructor(idtipo, tipo, descripcion) {
//     this.#idtipo = idtipo;
//     this.#tipo = tipo;
//     this.#descripcion = descripcion;
//   }
//   get idtipo() {
//     return this.#idtipo;
//   }
//   get tipo() {
//     return this.#tipo;
//   }
//   get descripcion() {
//     return this.#descripcion;
//   }
//   set idtipo(idtipo) {
//     this.#idtipo = idtipo;
//   }
//   set tipo(tipo) {
//     this.#tipo = tipo;
//   }
//   set descripcion(descripcion) {
//     this.#descripcion = descripcion;
//   }

//   toJSON() {
//     let oTipo = {
//       idtipo: this.#idtipo,
//       tipo: this.#tipo,
//       descripcion: this.#descripcion,
//     };
//     return oTipo;
//   }
// }

// class Componente {
//   #idcomponente;
//   #nombre;
//   #descripcion;
//   #precio;
//   #idtipo;
//   constructor(idcomponente, nombre, descripcion, precio, idtipo) {
//     this.#idcomponente = idcomponente;
//     this.#nombre = nombre;
//     this.#descripcion = descripcion;
//     this.#precio = precio;
//     this.#idtipo = idtipo;
//   }
//   get idcomponente() {
//     return this.#idcomponente;
//   }
//   get nombre() {
//     return this.#nombre;
//   }
//   get descripcion() {
//     return this.#descripcion;
//   }
//   get precio() {
//     return this.#precio;
//   }
//   get idtipo() {
//     return this.#idtipo;
//   }
//   set idcomponente(idcomponente) {
//     this.#idcomponente = idcomponente;
//   }
//   set nombre(nombre) {
//     this.#nombre = nombre;
//   }
//   set descripcion(descripcion) {
//     this.#descripcion = descripcion;
//   }
//   set precio(precio) {
//     this.#precio = precio;
//   }
//   set idtipo(idtipo) {
//     this.#idtipo = idtipo;
//   }

//   toJSON() {
//     let oComponente = {
//       idcomponente: this.#idcomponente,
//       nombre: this.#nombre,
//       descripcion: this.#descripcion,
//       precio: this.#precio,
//       idtipo: this.#idtipo,
//     };
//     return oComponente;
//   }
// }

// class Empresa {
//   async altaTipo(oTipo) {
//     let datos = new FormData();

//     datos.append("tipo", oTipo.tipo);
//     datos.append("descripcion", oTipo.descripcion);

//     let respuesta = await peticionPOST("alta_tipo.php", datos);

//     return respuesta;
//   }

//   async modificarComponente(oComponente) {
//     let datos = new FormData();

//     // Se podría pasar campo a campo al servidor
//     // pero en esta ocasión vamos a pasar todos los datos
//     // en un solo parámetro cuyos datos van en formato JSON
//     datos.append("componente", JSON.stringify(oComponente));

//     let respuesta = await peticionPOST("modificar_componente.php", datos);

//     return respuesta;
//   }

//   async altaComponente(oComponente) {
//     let datos = new FormData();

//     // Se podría pasar campo a campo al servidor
//     // pero en esta ocasión vamos a pasar todos los datos
//     // en un solo parámetro cuyos datos van en formato JSON
//     datos.append("componente", JSON.stringify(oComponente));

//     let respuesta = await peticionPOST("alta_componente.php", datos);

//     return respuesta;
//   }

//   async getTipos() {
//     let datos = new FormData();

//     let respuesta = await peticionGET("get_tipos.php", datos);

//     return respuesta;
//   }

//   async buscarComponente(idComponente) {
//     let datos = new FormData();

//     datos.append("idcomponente", idComponente);

//     let respuesta = await peticionPOST("buscar_componente.php", datos);

//     return respuesta;
//   }

//   async borrarComponente(idComponente) {
//     let datos = new FormData();

//     datos.append("idcomponente", idComponente);

//     let respuesta = await peticionPOST("borrar_componente.php", datos);

//     return respuesta;
//   }

//   async listadoTipoComponentes() {
//     let listado = "";

//     let respuesta = await peticionGET("get_tipos.php", new FormData());

//     if (!respuesta.ok) {
//       listado = respuesta.mensaje;
//     } else {
//       listado = "<table class='table table-striped'>";
//       listado +=
//         "<thead><tr><th>IDTIPO</th><th>TIPO</th><th>DESCRIPCIÓN</th></tr></thead>";
//       listado += "<tbody>";

//       for (let tipo of respuesta.datos) {
//         listado += "<tr><td>" + tipo.idtipo + "</td>";
//         listado += "<td>" + tipo.tipo + "</td>";
//         listado += "<td>" + tipo.descripcion + "</td></tr>";
//       }
//       listado += "</tbody></table>";
//     }

//     return listado;
//   }

//   async listadoPorTipo(idTipo) {
//     let datos = new FormData();

//     datos.append("idtipo", idTipo);

//     let respuesta = await peticionGET("get_componentes_por_tipo.php", datos);

//     return respuesta;
//   }

//   async listadoComponentes() {
//     let datos = new FormData();

//     let respuesta = await peticionGET("get_componentes.php", datos);

//     return respuesta;
//   }

//   async listadoPorPrecio(precioMin, precioMax) {
//     let datos = new FormData();
//     datos.append("precioMin", precioMin);
//     datos.append("precioMax", precioMax);

//     let respuesta = await peticionGET("get_componentes_precio.php", datos);

//     return respuesta;
//   }

//   async buscarTipoPorNombre(nombreTipo){
//     let datos = new FormData();
//     datos.append("nombre", nombreTipo);

//     let respuesta = await peticionGET("get_tipo_componentes_nombre.php", datos);

//     return respuesta;
//   }
// }


// ==========================PARTE CLIENTE===============================

class Cliente {
    #id;
    #nombre_completo;
    #telefono;
    #email;
    #id_cp;

    constructor(id, nombre_completo, telefono, email, id_cp) {
        this.#id = id;
        this.#nombre_completo = nombre_completo;
        this.#telefono = telefono;
        this.#email = email;
        this.#id_cp = id_cp;
    }

    get id() {
        return this.#id;
    }

    get nombre_completo() {
        return this.#nombre_completo;
    }

    get telefono() {
        return this.#telefono;
    }

    get email() {
        return this.#email;
    }

    get id_cp() {
        return this.#id_cp;
    }

    set id(value) {
        this.#id = value;
    }

    set nombre_completo(value) {
        this.#nombre_completo = value;
    }

    set telefono(value) {
        this.#telefono = value;
    }

    set email(value) {
        this.#email = value;
    }

    set id_cp(value) {
        this.#id_cp = value;
    }

    toJSON() {
        return {
            id: this.#id,
            nombre_completo: this.#nombre_completo,
            telefono: this.#telefono,
            email: this.#email,
            id_cp: this.#id_cp,
        };
    }
}

class GestionClientes {
    async crearCliente(oCliente) {
        let datos = new FormData();

        datos.append("cliente", JSON.stringify(oCliente));

        let respuesta = await peticionPOST("crear_cliente.php", datos);

        return respuesta;
    }

    async getCliente() {
        return await peticionGET("get_clientes.php", new FormData());
    }

    async getClientesNombres() {
        return await peticionGET("get_clientes.php", new FormData());
    }

async buscarCliente(id) {
        let datos = new FormData();

        datos.append("id", id);

        let respuesta = await peticionGET("buscar_cliente.php", datos);

        return respuesta;
    }

    async borrarCliente(id) {
        let datos = new FormData();

        datos.append("id", id);

        let respuesta = await peticionPOST("borrar_cliente.php", datos);

        return respuesta;
    }
}