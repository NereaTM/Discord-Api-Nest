import { Test, TestingModule } from '@nestjs/testing';
import { GuildsService } from './guilds.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Guild } from './entities/guild.entity';
import { NotFoundException } from '@nestjs/common';

describe('GuildsService', () => {
  let service: GuildsService;

  const mockGuildRepository = {
    find: jest.fn(),
    findOneBy: jest.fn().mockResolvedValue(null),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GuildsService,
        { provide: getRepositoryToken(Guild), useValue: mockGuildRepository },
      ],
    }).compile();
    service = module.get<GuildsService>(GuildsService);
  });

  it('debe estar definido', () => expect(service).toBeDefined());

  it('debe lanzar NotFoundException si el guild no existe', async () => {
    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });
});