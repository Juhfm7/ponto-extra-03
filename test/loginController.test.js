const chai = require('chai');
const sinon = require('sinon');
const supertest = require('supertest');
const express = require('express');
const bodyParser = require('body-parser');
const { loginController } = require('../src/controllers/loginController');
const UserService = require('../src/services/userService');

const expect = chai.expect;
const app = express();
app.use(bodyParser.json());
app.post('/login', loginController);

describe('Login Controller', () => {
  let loginStub;

  beforeEach(() => {
    loginStub = sinon.stub(UserService, 'login');
  });

  afterEach(() => {
    loginStub.restore();
  });

  it('deve retornar sucesso para credenciais válidas', async () => {
    loginStub.returns({ id: 1, username: 'admin', password: '123456' });
    const res = await supertest(app)
      .post('/login')
      .send({ username: 'admin', password: '123456' });
    expect(res.status).to.equal(200);
    expect(res.body.message).to.equal('Login successful');
    expect(res.body.user.username).to.equal('admin');
  });

  it('deve retornar erro para credenciais inválidas', async () => {
    loginStub.returns(null);
    const res = await supertest(app)
      .post('/login')
      .send({ username: 'admin', password: 'wrong' });
    expect(res.status).to.equal(401);
    expect(res.body.message).to.equal('Invalid credentials');
  });

  it('deve chamar UserService.login com os parâmetros corretos', async () => {
    loginStub.returns(null);
    await supertest(app)
      .post('/login')
      .send({ username: 'user', password: 'pass' });
    expect(loginStub.calledWith('user', 'pass')).to.be.true;
  });

  it('deve retornar erro se não enviar username', async () => {
    loginStub.returns(null);
    const res = await supertest(app)
      .post('/login')
      .send({ password: '123456' });
    expect(res.status).to.equal(401);
    expect(res.body.message).to.equal('Invalid credentials');
  });

  it('deve retornar erro se não enviar password', async () => {
    loginStub.returns(null);
    const res = await supertest(app)
      .post('/login')
      .send({ username: 'admin' });
    expect(res.status).to.equal(401);
    expect(res.body.message).to.equal('Invalid credentials');
  });
});
