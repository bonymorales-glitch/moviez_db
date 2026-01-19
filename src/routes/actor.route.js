import { Router } from "express";
import {getAll, create, getOne, remover, update} from "../controllers/actor.controller.js";

const router = Router();

//definir rutas

router.route('/actors')
.get(getAll)
.post(create);

router.route('/actors/:id')
.get(getOne)
.put(update)
.delete(remover);

export default router;