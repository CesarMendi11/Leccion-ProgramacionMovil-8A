import { Camion } from './camion';  // Importar la clase Camion
import { Encomienda } from './encomienda';  // Importar la clase Encomienda

export class GuiaEnvio {
    idGuia: string;
    camionDisponible: Camion;
    encomiendas: Encomienda[];
    pesoDisponible: number;
    estado: "libre" | "ocupado";

    constructor(idGuia: string, camionDisponible: Camion, encomiendas: Encomienda[], pesoDisponible: number, estado: "libre" | "ocupado") {
        this.idGuia = idGuia;
        this.camionDisponible = camionDisponible;
        this.encomiendas = encomiendas;
        this.pesoDisponible = pesoDisponible;
        this.estado = estado;
    }
}
