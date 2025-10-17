// ListaCliente.ts

import { Cliente } from '../entidades/cliente'; // <- named export

const CLIENTES_KEY = 'clientes'; // Clave para guardar en localStorage

export class ListaCliente {
    // Función para obtener todos los clientes
    static obtenerClientes(): Cliente[] {
        const data = localStorage.getItem(CLIENTES_KEY);
        if (!data) {
            // Si no hay datos, devolvemos un array vacío y creamos una data inicial
            const dataInicial: Cliente[] = [];
            localStorage.setItem(CLIENTES_KEY, JSON.stringify(dataInicial));
            return dataInicial;
        }

        // 1. Parsear los datos de string a array de objetos
        const clientes: Cliente[] = JSON.parse(data) as Cliente[];

        // 2. CORRECCIÓN: Convertir la propiedad fechaNacimiento de string a objeto Date
        // Esto es necesario porque localStorage solo almacena strings.
        clientes.forEach(cliente => {
            if (cliente.fechaNacimiento && typeof cliente.fechaNacimiento === 'string') {
                // Sobrescribimos la propiedad con un nuevo objeto Date
                cliente.fechaNacimiento = new Date(cliente.fechaNacimiento);
            }
        });

        return clientes;
    }

    // Función para guardar un nuevo cliente
    static guardarCliente(cliente: Cliente): void {
        const clientes = ListaCliente.obtenerClientes();
        // Validar que el código del cliente no exista ya
        if (clientes.some(c => c.codigo === cliente.codigo)) {
            alert('Error: Ya existe un cliente con ese código.');
            throw new Error("Código de cliente duplicado");
        }
        clientes.push(cliente);
        localStorage.setItem(CLIENTES_KEY, JSON.stringify(clientes));
    }

    // Función para actualizar un cliente existente
    static actualizarCliente(clienteActualizado: Cliente): void {
        let clientes = ListaCliente.obtenerClientes();
        clientes = clientes.map(cliente =>
            cliente.codigo === clienteActualizado.codigo ? clienteActualizado : cliente
        );
        localStorage.setItem(CLIENTES_KEY, JSON.stringify(clientes));
    }

    // Función para eliminar un cliente por su código
    static eliminarCliente(codigo: string): void {
        let clientes = ListaCliente.obtenerClientes();
        clientes = clientes.filter(cliente => cliente.codigo !== codigo);
        localStorage.setItem(CLIENTES_KEY, JSON.stringify(clientes));
    }
}