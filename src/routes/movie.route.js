import { Router } from "express";
import {getAll, create, getOne, remover, update, setGenresMovies, setActoresMovies, setDirectorsMovies} from "../controllers/movie.controller.js";

const router = Router();

//definir rutas

router.route('/movies')
.get(getAll)
.post(create);

router.route('/movies/:id')
.get(getOne)
.put(update)
.delete(remover);

router.route('/movies/:id/genres')
.post(setGenresMovies);

router.route('/movies/:id/actors')
.post(setActoresMovies);

router.route('/movies/:id/directors')
.post(setDirectorsMovies);

export default router;