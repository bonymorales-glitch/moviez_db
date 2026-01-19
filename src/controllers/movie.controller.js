import { catchError } from "../middlewares/catchError.js";
import Movie from "../models/movie.model.js";
import Genre from "../models/genre.model.js";
import Actor from "../models/actor.model.js";
import Director from "../models/director.model.js"; 

export const getAll = catchError(async (req, res) => {
  const results = await Movie.findAll({include : [Genre, Actor, Director]});
  return res.json(results);
});

export const create = catchError(async (req, res) => {
  const result = await Movie.create(req.body);
  return res.status(201).json(result);
});

export const getOne = catchError(async (req, res) => {
  const { id } = req.params;
  const result = await Movie.findByPk(id, {include:[Genre, Actor, Director]});
  if (!result) return res.sendStatus(404);
  return res.json(result);
});

export const remover = catchError(async (req, res) => {
  const { id } = req.params;
  const deleted = await Movie.destroy({ where: { id } });
  console.log(deleted);
  if (!deleted) return res.sendStatus(404);
  return res.sendStatus(204);
});

export const update = catchError(async (req, res) => {
  const { id } = req.params;
  const result = await Movie.update(req.body, { where: { id }, returning: true });
  if (result[0] === 0) return res.sendStatus(404);
  return res.json(result[1][0]);
});


export const setGenresMovies = catchError(async (req, res) => {
    const { id } = req.params; // id de la película
    const genreIds = req.body; // ids de los géneros

    const movie = await Movie.findByPk(id); //busca la pelicula
    if (!movie) return res.sendStatus(404); // si no existe, 404

    await movie.setGenres(genreIds); // asigna géneros a la película
    const genres = await movie.getGenres(); // obtiene los géneros asociados

    return res.status(201).json(genres); //devuelve los géneros asignados
});

export const setActoresMovies = catchError(async (req, res) => {
    const { id } = req.params; // id de la película
    const actorIds = req.body; // ids de los actores

    const movie = await Movie.findByPk(id); //busca la pelicula
    if (!movie) return res.sendStatus(404); // si no existe, 404

    await movie.setActors(actorIds); // asigna actores a la película
    const actors = await movie.getActors(); // obtiene los actores asociados

    return res.status(201).json(actors); //devuelve los actores asignados
});

export const setDirectorsMovies = catchError(async (req, res) => {
    const { id } = req.params; // id de la película
    const directorIds = req.body; // ids de los directores

    const movie = await Movie.findByPk(id); //busca la pelicula
    if (!movie) return res.sendStatus(404); // si no existe, 404

    await movie.setDirectors(directorIds); // asigna directores a la película
    const directors = await movie.getDirectors(); // obtiene los directores asociados

    return res.status(201).json(directors); //devuelve los directores asignados
});
 