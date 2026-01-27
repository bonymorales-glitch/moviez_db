import { catchError } from "../middlewares/catchError.js";
import Genre from "../models/genre.model.js";
import Movie from "../models/movie.model.js";

export const getAll = catchError(async (req, res) => {
  const results = await Genre.findAll({ include : [Movie] });
  return res.json(results);
});

export const create = catchError(async (req, res) => {
  const result = await Genre.create(req.body);
  return res.status(201).json(result);
});

export const getOne = catchError(async (req, res) => {
  const { id } = req.params;
  const result = await Genre.findByPk(id, {include: [Movie]});
  if (!result) return res.sendStatus(404);
  return res.json(result);
});

export const remover = catchError(async (req, res) => {
  const { id } = req.params;
  const deleted = await Genre.destroy({ where: { id } });
  console.log(deleted);
  if (!deleted) return res.sendStatus(404);
  return res.sendStatus(204);
});

export const update = catchError(async (req, res) => {
  const { id } = req.params;
  const result = await Genre.update(req.body, { where: { id }, returning: true });
  if (result[0] === 0) return res.sendStatus(404);
  return res.json(result[1][0]);
});
