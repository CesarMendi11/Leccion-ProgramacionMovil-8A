import { Cliente } from './cliente';  // Importar la clase Cliente

export class Encomienda {
    codigo: string;
    peso: number;
    direccion: string;
    costoEnvio: number;
    cliente: Cliente;

    constructor(codigo: string, peso: number, direccion: string, costoEnvio: number, cliente: Cliente) {
        this.codigo = codigo;
        this.peso = peso;
        this.direccion = direccion;
        this.costoEnvio = costoEnvio;
        this.cliente = cliente;
    }
}
