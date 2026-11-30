import { Request, Response } from "express";
import { VideojuegoService } from "./videojuego.service";

export class VideojuegoController {

    private readonly videojuegoService = new VideojuegoService();

    create = async (req: Request, res: Response): Promise<void> => {
        const videojuego = await this.videojuegoService.create(req.body);
        res.status(201).json(videojuego);
    };

    findAll = async (_req: Request, res: Response): Promise<void> => {
        const videojuegos = await this.videojuegoService.findAll();
        res.status(200).json(videojuegos);
    };

    findById = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
        const videojuego = await this.videojuegoService.findById(req.params.id);
        res.status(200).json(videojuego);
    };

    update = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
        const videojuego = await this.videojuegoService.update(req.params.id, req.body);
        res.status(200).json(videojuego);
    };

    delete = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
        await this.videojuegoService.delete(req.params.id);
        res.status(204).send();
    };
}
