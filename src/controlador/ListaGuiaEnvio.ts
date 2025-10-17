import { GuiaEnvio } from '../entidades/guiaenvio';

const GUIAS_KEY = 'guias'; // Clave para guardar en localStorage

export class ListaGuiaEnvio {
    // Función para obtener todas las guías de envío
    static obtenerGuias(): GuiaEnvio[] {
        const data = localStorage.getItem(GUIAS_KEY);
        if (!data) {
            const dataInicial: GuiaEnvio[] = [];
            localStorage.setItem(GUIAS_KEY, JSON.stringify(dataInicial));
            return dataInicial;
        }
        return JSON.parse(data);
    }

    // Función para guardar una nueva guía de envío
    static guardarGuia(guiaEnvio: GuiaEnvio): void {
        const guias = ListaGuiaEnvio.obtenerGuias();
        // Validar que el ID de la guía no exista ya
        if (guias.some(g => g.idGuia === guiaEnvio.idGuia)) {
            alert('Error: Ya existe una guía con ese ID.');
            throw new Error("ID de guía duplicado");
        }
        guias.push(guiaEnvio);
        localStorage.setItem(GUIAS_KEY, JSON.stringify(guias));
    }

    // Función para actualizar una guía de envío existente
    static actualizarGuia(guiaEnvioActualizada: GuiaEnvio): void {
        let guias = ListaGuiaEnvio.obtenerGuias();
        guias = guias.map(guia =>
            guia.idGuia === guiaEnvioActualizada.idGuia ? guiaEnvioActualizada : guia
        );
        localStorage.setItem(GUIAS_KEY, JSON.stringify(guias));
    }

    // Función para eliminar una guía de envío por su ID
    static eliminarGuia(idGuia: string): void {
        let guias = ListaGuiaEnvio.obtenerGuias();
        guias = guias.filter(guia => guia.idGuia !== idGuia);
        localStorage.setItem(GUIAS_KEY, JSON.stringify(guias));
    }

    // 🌟 Nueva función de utilidad para obtener los IDs de camiones Ocupados (0.25 Ptos)
    static obtenerIdCamionesOcupados(): string[] {
        const guias = ListaGuiaEnvio.obtenerGuias();
        return guias
            .filter(guia => guia.estado === 'ocupado')
            .map(guia => guia.camionDisponible.idCamion);
    }

    // 🌟 Nueva función de utilidad para obtener los códigos de encomiendas ASIGNADAS
    static obtenerCodigosEncomiendasAsignadas(): string[] {
        const guias = ListaGuiaEnvio.obtenerGuias();
        // Usa flatMap para obtener una lista plana de todos los códigos de encomiendas en todas las guías
        return guias.flatMap(guia => guia.encomiendas.map(e => e.codigo));
    }
}