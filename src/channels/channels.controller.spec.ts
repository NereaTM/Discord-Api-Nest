import { Test } from '@nestjs/testing';
import { ChannelsController } from './channels.controller';
import { ChannelsService } from './channels.service';
import { GuildOwnerGuard } from '../auth/guards/guild-owner.guard';

describe('ChannelsController', () => {
  let controller: ChannelsController;

  const mockService = {
    findAll: jest.fn().mockResolvedValue([]),
    findOne: jest.fn().mockResolvedValue({ id: 1, name: 'general' }),
    create: jest.fn().mockResolvedValue({ id: 1 }),
    update: jest.fn().mockResolvedValue({ id: 1 }),
    remove: jest.fn().mockResolvedValue({ message: 'Canal eliminado correctamente' }),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [ChannelsController],
      providers: [{ provide: ChannelsService, useValue: mockService }],
    })
      .overrideGuard(GuildOwnerGuard).useValue({ canActivate: () => true })
      .compile();
    controller = module.get(ChannelsController);
  });

  it('debe estar definido', () => expect(controller).toBeDefined());
  it('findAll devuelve lista', async () => expect(await controller.findAll()).toEqual([]));
  it('findOne devuelve canal', async () => expect(await controller.findOne('1')).toEqual({ id: 1, name: 'general' }));
});