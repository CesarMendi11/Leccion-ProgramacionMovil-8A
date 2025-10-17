import { Camion } from '../entidades/camion';

const CAMIONES_KEY = 'camiones'; // Clave para guardar en localStorage

export class ListaCamion {
    // Función para obtener todos los camiones
    static obtenerCamiones(): Camion[] {
        const data = localStorage.getItem(CAMIONES_KEY);
        if (!data) {
            const dataInicial: Camion[] = [];
            localStorage.setItem(CAMIONES_KEY, JSON.stringify(dataInicial));
            return dataInicial;
        }
        return JSON.parse(data);
    }

    // Función para guardar un nuevo camión
    static guardarCamion(camion: Camion): void {
        const camiones = ListaCamion.obtenerCamiones();
        // Validar que el ID del camión no exista ya
        if (camiones.some(c => c.idCamion === camion.idCamion)) {
            alert('Error: Ya existe un camión con ese ID.');
            throw new Error("ID de camión duplicado");
        }
        camiones.push(camion);
        localStorage.setItem(CAMIONES_KEY, JSON.stringify(camiones));
    }

    // Función para actualizar un camión existente
    static actualizarCamion(camionActualizado: Camion): void {
        let camiones = ListaCamion.obtenerCamiones();
        camiones = camiones.map(camion =>
            camion.idCamion === camionActualizado.idCamion ? camionActualizado : camion
        );
        localStorage.setItem(CAMIONES_KEY, JSON.stringify(camiones));
    }

    // Función para eliminar un camión por su ID
    static eliminarCamion(idCamion: string): void {
        let camiones = ListaCamion.obtenerCamiones();
        camiones = camiones.filter(camion => camion.idCamion !== idCamion);
        localStorage.setItem(CAMIONES_KEY, JSON.stringify(camiones));
    }
}
