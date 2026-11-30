import { ObjectId } from "mongodb";

export interface Videojuego {
    _id?: ObjectId;
    title: string;
    description: string;
    genre: string;
    available: boolean;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Datos que el cliente puede enviar sobre un demo.
 * Todos los campos son opcionales; el servicio valida qué es
 * obligatorio según la operación (crear vs. actualizar).
 */
export interface VideojuegoDTO {
    title?: string;
    description?: string;
    genre?: string;
    available?: boolean;
}
