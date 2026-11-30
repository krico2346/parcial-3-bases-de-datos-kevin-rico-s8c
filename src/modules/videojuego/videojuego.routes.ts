import { Router } from "express";
import { VideojuegoController } from "./videojuego.controller";
import { asyncHandler } from "../../shared/middlewares/asyncHandler";

const router = Router();
const videojuegoController = new VideojuegoController();

router.post("/", asyncHandler(videojuegoController.create));
router.get("/", asyncHandler(videojuegoController.findAll));
router.get("/:id", asyncHandler(videojuegoController.findById));
router.put("/:id", asyncHandler(videojuegoController.update));
router.delete("/:id", asyncHandler(videojuegoController.delete));

export default router;
