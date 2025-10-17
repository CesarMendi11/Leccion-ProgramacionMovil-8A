export class Camion {
    idCamion: string;
    placa: string;
    propietario: string;
    peso: number;

    constructor(idCamion: string, placa: string, propietario: string, peso: number) {
        this.idCamion = idCamion;
        this.placa = placa;
        this.propietario = propietario;
        this.peso = peso;
    }
}
