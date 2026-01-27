import request from 'supertest';
import app from '../src/app.js';

let id;

test("POST /movies -> debe crear una movie", async () => {
  const data = { name: "Pirana", synopsis: "peses carnivoros", releaseYear: "1958", image: "foto1" };
  const res = await request(app).post('/api/movies').send(data);
  id=res.body.id;
  console.log(id);
  expect(res.status).toBe(201); // created
  expect(res.body.name).toBe(data.name);
  console.log(res.body);
});

test("GET /movies -> Retornar todas las movies", async () => {
  const res = await request(app).get('/api/movies');
  expect(res.status).toBe(200); // ok
  console.log(res.body);
});


test('PUT /movies -> Actualizar un movie', async () => {
  const data = { name: " Pirana 2" };
  const res = await request(app).put(`/api/movies/${id}`).send(data);
  expect(res.status).toBe(200); // created
  expect(res.body.name).toBe(data.name);
  console.log(res.body);
});

//router.route('/movies/:id/genres')

test('POST /movies/:id/genres -> Asignar géneros a una pelicula', async () => {
  const genreId = 4;
  const res = await  request(app).post(`/api/movies/${id}/genres`).send([genreId]);
  expect(res.status).toBe(201);
  expect(res.body).toBeInstanceOf(Array);
  console.log(res.body);
});

//router.route('/movies/:id/actors')

test('POST /movies/:id/actors -> Asignar géneros a una pelicula', async () => {
  const actorId = 2;
  const res = await  request(app).post(`/api/movies/${id}/actors`).send([actorId]);
  expect(res.status).toBe(201);
  expect(res.body).toBeInstanceOf(Array);
  console.log(res.body);
});

//router.route('/movies/:id/directors')

test('POST /movies/:id/directors -> Asignar géneros a una pelicula', async () => {
  const directorId = 1;
  const res = await  request(app).post(`/api/movies/${id}/directors`).send([directorId]);
  expect(res.status).toBe(201);
  expect(res.body).toBeInstanceOf(Array);
  console.log(res.body);
});



test('DELETE /movies -> Eliminar un movie', async () => {
  const res = await request(app).delete(`/api/movies/${id}`);
  expect(res.status).toBe(204);
});
