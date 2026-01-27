import request from 'supertest';
import app from '../src/app.js';

let id;

test("POST /actors -> debe crear un actor", async () => {
  const data = { first_name: "Silvester", last_name: "stalone", nationality:"Estadounidense", birthday: "25 julio", image:"foto1" };
  const res = await request(app).post('/api/actors').send(data);
  id = res.body.id;
  expect(res.status).toBe(201); // created
  expect(res.body.name).toBe(data.name);
  console.log(res.body);
});

test("GET /actors -> Retornar todas los actores", async () => {
  const res = await request(app).get('/api/actors');
  expect(res.status).toBe(200); // ok
  console.log(res.body);
});


test('PUT /actors -> Actualizar un actor', async () => {
  const data = { birthday: "25 julio 1966" };
  const res = await request(app).put(`/api/actors/${id}`).send(data);
  expect(res.status).toBe(200); // created
  expect(res.body.name).toBe(data.name);
  console.log(res.body);
});

test('DELETE /actors -> Eliminar un actor', async () => {
  const res = await request(app).delete(`/api/actors/${id}`);
  expect(res.status).toBe(204);
});