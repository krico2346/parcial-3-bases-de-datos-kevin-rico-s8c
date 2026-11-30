import { ObjectId } from "mongodb";
import { Videojuego, VideojuegoDTO } from "./videojuego.model";
import { VideojuegoRepository } from "./videojuego.repository";
import { BadRequestError, NotFoundError } from "../../shared/errors/AppError";

export class VideojuegoService {

    private readonly VideojuegoRepository = new VideojuegoRepository();

    async create(data: VideojuegoDTO): Promise<Videojuego> {
        const title = this.requireString(data?.title, "title");
        const description = this.requireString(data?.description, "description");
        const genre = this.requireString(data?.genre, "genre");

        const now = new Date();
        return this.VideojuegoRepository.create({
            title,
            description,
            genre,
            available: typeof data.available === "boolean" ? data.available : true,
            createdAt: now,
            updatedAt: now,
        });
    }

    async findAll(): Promise<Videojuego[]> {
        return this.VideojuegoRepository.findAll();
    }

    async findById(id: string): Promise<Videojuego> {
        const videojuego = await this.VideojuegoRepository.findById(this.toObjectId(id));
        if (!videojuego) {
            throw new NotFoundError("Registro no encontrado");
        }
        return videojuego;
    }

    async update(id: string, data: VideojuegoDTO): Promise<Videojuego> {
        const objectId = this.toObjectId(id);
        const changes: Partial<Videojuego> = {};

        if (data.title !== undefined) changes.title = this.requireString(data.title, "title");
        if (data.description !== undefined) changes.description = this.requireString(data.description, "description");
        if (data.genre !== undefined) changes.genre = this.requireString(data.genre, "genre");
        if (data.available !== undefined) {
            if (typeof data.available !== "boolean") {
                throw new BadRequestError("El campo 'available' debe ser booleano");
            }
            changes.available = data.available;
        }

        if (Object.keys(changes).length === 0) {
            throw new BadRequestError("No se enviaron campos para actualizar");
        }
        changes.updatedAt = new Date();

        const updated = await this.VideojuegoRepository.update(objectId, changes);
        if (!updated) {
            throw new NotFoundError("Registro no encontrado");
        }
        return updated;
    }

    async delete(id: string): Promise<void> {
        const deleted = await this.VideojuegoRepository.delete(this.toObjectId(id));
        if (!deleted) {
            throw new NotFoundError("Registro no encontrado");
        }
    }

    private requireString(value: unknown, field: string): string {
        if (typeof value !== "string" || value.trim() === "") {
            throw new BadRequestError(`El campo '${field}' es obligatorio y debe ser un texto no vacío`);
        }
        return value.trim();
    }

    private toObjectId(id: string): ObjectId {
        if (!ObjectId.isValid(id)) {
            throw new BadRequestError(`Identificador inválido: ${id}`);
        }
        return new ObjectId(id);
    }
}
