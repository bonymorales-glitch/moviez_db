import request from 'supertest';
import app from '../src/app.js';

let id;

test("POST /directors -> debe crear un director", async () => {
  const data = { first_name: "Jorge Ali", last_name: "Triana", nationality: "Colombiano", image: "foto1", birthday: "1980-10-28" };
  const res = await request(app).post('/api/directors').send(data);
  id = res.body.id;
  expect(res.status).toBe(201); // created
  expect(res.body.first_name).toBe(data.first_name);
  console.log(res.body);
});

test("GET /directors -> Retornar todas los directores", async () => {
  const res = await request(app).get('/api/directors');
  expect(res.status).toBe(200); // ok
  console.log(res.body);
});


test('PUT /directors -> Actualizar un director', async () => {
  const data = { birthday: "1980-11-30" };
  const res = await request(app).put(`/api/directors/${id}`).send(data);
  //console.log(res.statusCode);
  //console.log(res.body);
  expect(res.status).toBe(200); // created
  expect(res.body.birthday.split("T")[0]).toBe(data.birthday);
  console.log(res.body);
});

test('DELETE /directors -> Eliminar un director', async () => {
  const res = await request(app).delete(`/api/directors/${id}`);
  expect(res.status).toBe(204);
});
