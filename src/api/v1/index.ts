import { Router } from "express";
import videojuegoRoutes from "../../modules/videojuego/videojuego.routes";

const router = Router();

router.use("/videojuego", videojuegoRoutes);

export default router;
