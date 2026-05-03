import { Test } from '@nestjs/testing';
import { GuildsController } from './guilds.controller';
import { GuildsService } from './guilds.service';
import { GuildOwnerGuard } from '../auth/guards/guild-owner.guard';

describe('GuildsController', () => {
  let controller: GuildsController;

  const mockService = {
    findAll: jest.fn().mockResolvedValue([]),
    findOne: jest.fn().mockResolvedValue({ id: 1, name: 'Mi servidor' }),
    create: jest.fn().mockResolvedValue({ id: 1 }),
    update: jest.fn().mockResolvedValue({ id: 1 }),
    remove: jest.fn().mockResolvedValue({ message: 'Servidor eliminado' }),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [GuildsController],
      providers: [{ provide: GuildsService, useValue: mockService }],
    })
      .overrideGuard(GuildOwnerGuard).useValue({ canActivate: () => true })
      .compile();
    controller = module.get(GuildsController);
  });

  it('debe estar definido', () => expect(controller).toBeDefined());
  it('findAll devuelve lista', async () => expect(await controller.findAll()).toEqual([]));
  it('findOne devuelve guild', async () => expect(await controller.findOne('1')).toEqual({ id: 1, name: 'Mi servidor' }));
});