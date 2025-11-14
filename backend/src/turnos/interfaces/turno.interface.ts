export interface Turno {
    id: number;
    nombreCliente: string;
    tipoTramite: string;
    prioridad: string;
    fechaCreacion: Date;
    atendido: boolean;
}
