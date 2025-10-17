export class Cliente {
    codigo: string;
    cedula: string;
    nombres: string;
    fechaNacimiento: Date;
    direccion: string;

    constructor(codigo: string, cedula: string, nombres: string, fechaNacimiento: Date, direccion: string) {
        this.codigo = codigo;
        this.cedula = cedula;
        this.nombres = nombres;
        this.fechaNacimiento = fechaNacimiento;
        this.direccion = direccion;
    }
}
