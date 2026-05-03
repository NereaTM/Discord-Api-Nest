import { Test } from '@nestjs/testing';
import { MessagesController } from './messages.controller';
import { MessagesService } from './messages.service';

describe('MessagesController', () => {
  let controller: MessagesController;

  const mockService = {
    findByChannel: jest.fn().mockResolvedValue([]),
    findOne: jest.fn().mockResolvedValue({ id: 1, content: 'hola' }),
    create: jest.fn().mockResolvedValue({ id: 1 }),
    update: jest.fn().mockResolvedValue({ id: 1 }),
    remove: jest.fn().mockResolvedValue({ message: 'Mensaje eliminado correctamente' }),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [MessagesController],
      providers: [{ provide: MessagesService, useValue: mockService }],
    }).compile();
    controller = module.get(MessagesController);
  });

  it('debe estar definido', () => expect(controller).toBeDefined());
  it('findByChannel devuelve mensajes', async () => expect(await controller.findByChannel('1')).toEqual([]));
  it('findOne devuelve mensaje', async () => expect(await controller.findOne('1')).toEqual({ id: 1, content: 'hola' }));
  it('remove elimina mensaje', async () => expect(await controller.remove('1')).toEqual({ message: 'Mensaje eliminado correctamente' }));
});