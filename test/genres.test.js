import request from 'supertest';
import app from '../src/app.js';

let id;

test("POST /genres -> debe crear un genero", async () => {
  const data = { name: "Reggetone" };
  const res = await request(app).post('/api/genres').send(data);
  id = res.body.id;
  expect(res.status).toBe(201); // created
  expect(res.body.name).toBe(data.name);
  console.log(res.body);
});

test("GET /genres -> Retornar todas los generos", async () => {
  const res = await request(app).get('/api/genres');
  expect(res.status).toBe(200); // ok
  console.log(res.body);
});


test('PUT /genres -> Actualizar un genero', async () => {
  const data = { name: " Reggaeton" };
  const res = await request(app).put(`/api/genres/${id}`).send(data);
  expect(res.status).toBe(200); // created
  expect(res.body.name).toBe(data.name);
  console.log(res.body);
});

test('DELETE /genres -> Eliminar un género', async () => {
  const res = await request(app).delete(`/api/genres/${id}`);
  expect(res.status).toBe(204);
});