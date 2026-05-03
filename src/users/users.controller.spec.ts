import { Test } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

describe('UsersController', () => {
  let controller: UsersController;

  const mockService = {
    findAll: jest.fn().mockResolvedValue([]),
    findOne: jest.fn().mockResolvedValue({ id: 1 }),
    remove: jest.fn().mockResolvedValue({ message: 'Usuario eliminado correctamente' }),
    update: jest.fn().mockResolvedValue({ id: 1 }),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: mockService }],
    }).compile();
    controller = module.get(UsersController);
  });

  it('debe estar definido', () => expect(controller).toBeDefined());
  it('findAll devuelve lista', async () => expect(await controller.findAll()).toEqual([]));
  it('findOne devuelve usuario', async () => expect(await controller.findOne('1')).toEqual({ id: 1 }));
  it('remove elimina usuario', async () => expect(await controller.remove('1')).toEqual({ message: 'Usuario eliminado correctamente' }));
});