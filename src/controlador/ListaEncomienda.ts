import { Encomienda } from '../entidades/encomienda';

const ENCOMIENDAS_KEY = 'encomiendas'; // Clave para guardar en localStorage

export class ListaEncomienda {
    // Función para obtener todas las encomiendas
    static obtenerEncomiendas(): Encomienda[] {
        const data = localStorage.getItem(ENCOMIENDAS_KEY);
        if (!data) {
            const dataInicial: Encomienda[] = [];
            localStorage.setItem(ENCOMIENDAS_KEY, JSON.stringify(dataInicial));
            return dataInicial;
        }
        return JSON.parse(data);
    }

    // Función para guardar una nueva encomienda
    static guardarEncomienda(encomienda: Encomienda): void {
        const encomiendas = ListaEncomienda.obtenerEncomiendas();
        // Validar que el código de la encomienda no exista ya
        if (encomiendas.some(e => e.codigo === encomienda.codigo)) {
            alert('Error: Ya existe una encomienda con ese código.');
            throw new Error("Código de encomienda duplicado");
        }
        encomiendas.push(encomienda);
        localStorage.setItem(ENCOMIENDAS_KEY, JSON.stringify(encomiendas));
    }

    // Función para actualizar una encomienda existente
    static actualizarEncomienda(encomiendaActualizada: Encomienda): void {
        let encomiendas = ListaEncomienda.obtenerEncomiendas();
        encomiendas = encomiendas.map(encomienda =>
            encomienda.codigo === encomiendaActualizada.codigo ? encomiendaActualizada : encomienda
        );
        localStorage.setItem(ENCOMIENDAS_KEY, JSON.stringify(encomiendas));
    }

    // Función para eliminar una encomienda por su código
    static eliminarEncomienda(codigo: string): void {
        let encomiendas = ListaEncomienda.obtenerEncomiendas();
        encomiendas = encomiendas.filter(encomienda => encomienda.codigo !== codigo);
        localStorage.setItem(ENCOMIENDAS_KEY, JSON.stringify(encomiendas));
    }
}
