const fs = require("fs");

class Paciente{
    nombre;
    apellido;
    ci;
    direccion;
    sintomas;
    fecha;
    constructor(nombre, apellido, ci, direccion, sintomas, fecha) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.ci = ci;
        this.direccion = direccion;
        this.sintomas = sintomas;
        this.fecha = fecha;
    }
    modificar(nombre,apellido,direccion,sintomas){
        this.nombre=nombre;
        this.apellido=apellido;
        this.direccion=direccion;
        this.sintomas=sintomas;
    }
    informacion() {
        console.log("-------------------------------");
        console.log("-----Datos del paciente--------");
        console.log("-------------------------------\n");
        return `Nombre: ${this.nombre} ${this.apellido}
        \nCédula de Identidad: ${this.ci}
        \nSíntomas: ${this.sintomas}
        \nDirección: ${this.direccion}
        \nFecha: ${this.fecha}\n\n-------------------------------\n`;
    }
}

class Persona {
    #Lista = [];
    #JsonName = "";

    constructor(JsonName) {
        this.#JsonName = JsonName;
        if (fs.existsSync(JsonName)) {
            const dataBase = fs.readFileSync(JsonName, "utf8");
            const data = JSON.parse(dataBase).pacienteData;
            this.#Lista = data.map(a => new Paciente(a.nombre, a.apellido, a.ci, a.direccion, a.sintomas, a.fecha));
        } else {
            const dataBase = JSON.stringify({
                pacienteData: []
            }, null, 2);
            fs.writeFileSync(JsonName, dataBase);
        }
    }

    registrarPaciente(nombre, apellido, ci, direccion, sintomas, fecha) {
        const nuevoPaciente = new Paciente(nombre, apellido, ci, direccion, sintomas, fecha);
        this.#Lista.push(nuevoPaciente);
    }
    modificarPaciente(ci,nombre,apellido,direccion,sintomas){
         let paciente = this.buscarPaciente(ci);
         paciente.modificar(nombre,apellido,direccion,sintomas);

    }
    existePaciente(ci) {
        return this.#Lista.some(paciente => paciente.ci == ci);
    }
    buscarPaciente(ci) {
        return this.#Lista.find(paciente => paciente.ci == ci);
    }
    todosPaciente() {
        return this.#Lista;
    }
    eliminarPaciente(ci) {
        let i = this.#Lista.findIndex(paciente => paciente.ci == ci);
        if (i !== -1) {
            this.#Lista.splice(i, 1);
        }
    }
    guardar() {
        const dataBase = JSON.stringify({
            pacienteData: this.#Lista
        }, null, 2);
        fs.writeFileSync(this.#JsonName, dataBase);
    }
}

module.exports.Paciente = Paciente;
module.exports.Persona = Persona;
