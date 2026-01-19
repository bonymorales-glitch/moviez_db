import { Router } from "express";
import {getAll, create, getOne, remover, update} from "../controllers/genre.controller.js";

const router = Router();

//definir rutas

router.route('/genres')
.get(getAll)
.post(create);

router.route('/genres/:id')
.get(getOne)
.put(update)
.delete(remover);

export default router;