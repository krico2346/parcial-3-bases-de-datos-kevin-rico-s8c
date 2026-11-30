import { getDb } from "../../config/database";
import { Videojuego } from "./videojuego.model";
import { Collection, ObjectId } from "mongodb";

export class VideojuegoRepository {

    private collection(): Collection<Videojuego> {
        return getDb().collection<Videojuego>("videojuego");
    }

    async create(data: Omit<Videojuego, "_id">): Promise<Videojuego> {
        const result = await this.collection().insertOne(data as Videojuego);
        return { _id: result.insertedId, ...data };
    }

    async findAll(): Promise<Videojuego[]> {
        return this.collection().find().sort({ createdAt: -1 }).toArray();
    }

    async findById(id: ObjectId): Promise<Videojuego | null> {
        return this.collection().findOne({ _id: id });
    }

    async update(id: ObjectId, changes: Partial<Videojuego>): Promise<Videojuego | null> {
        const result = await this.collection().findOneAndUpdate(
            { _id: id },
            { $set: changes },
            { returnDocument: "after" }
        );
        return result ?? null;
    }

    async delete(id: ObjectId): Promise<boolean> {
        const result = await this.collection().deleteOne({ _id: id });
        return result.deletedCount === 1;
    }
}
