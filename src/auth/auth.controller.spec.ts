import { Test } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;

  const mockService = {
    register: jest.fn().mockResolvedValue({ message: 'Usuario registrado correctamente' }),
    login: jest.fn().mockResolvedValue({ access_token: 'token123' }),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: mockService }],
    }).compile();
    controller = module.get(AuthController);
  });

  it('debe estar definido', () => expect(controller).toBeDefined());
  it('register devuelve mensaje de éxito', async () => expect(await controller.register({ email: 'a@a.com', password: '1234' })).toEqual({ message: 'Usuario registrado correctamente' }));
  it('login devuelve token', async () => expect(await controller.login({ email: 'a@a.com', password: '1234' })).toEqual({ access_token: 'token123' }));
});