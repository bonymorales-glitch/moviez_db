import { Router } from "express";
import {getAll, create, getOne, remover, update} from "../controllers/director.controller.js";

const router = Router();

//definir rutas

router.route('/directors')
.get(getAll)
.post(create);

router.route('/directors/:id')
.get(getOne)
.put(update)
.delete(remover);

export default router;