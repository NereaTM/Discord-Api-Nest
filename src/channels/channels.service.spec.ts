import { Test } from '@nestjs/testing';
import { ChannelsService } from './channels.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Channel } from './entities/channel.entity';
import { GuildsService } from '../guilds/guilds.service';
import { NotFoundException } from '@nestjs/common';

describe('ChannelsService', () => {
  let service: ChannelsService;

  const mockRepo = {
    find: jest.fn().mockResolvedValue([]),
    findOne: jest.fn().mockResolvedValue({ id: 1, name: 'general' }),
    create: jest.fn().mockReturnValue({ id: 1, name: 'general' }),
    save: jest.fn().mockResolvedValue({ id: 1, name: 'general' }),
    update: jest.fn().mockResolvedValue({}),
    delete: jest.fn().mockResolvedValue({}),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        ChannelsService,
        { provide: getRepositoryToken(Channel), useValue: mockRepo },
        { provide: GuildsService, useValue: { findOne: jest.fn().mockResolvedValue({ id: 1 }) } },
      ],
    }).compile();
    service = module.get(ChannelsService);
  });

  it('debe estar definido', () => expect(service).toBeDefined());

  it('findOne devuelve canal', async () => {
    expect(await service.findOne(1)).toEqual({ id: 1, name: 'general' });
  });

  it('findOne lanza NotFoundException si no existe', async () => {
    mockRepo.findOne.mockResolvedValueOnce(null);
    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });

  it('remove elimina canal', async () => {
    expect(await service.remove(1)).toEqual({ message: 'Canal eliminado correctamente' });
  });
});