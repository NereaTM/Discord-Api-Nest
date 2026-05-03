import { Test } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { NotFoundException } from '@nestjs/common';

describe('UsersService', () => {
  let service: UsersService;

  const mockRepo = {
    find: jest.fn().mockResolvedValue([{ id: 1, email: 'a@a.com' }]),
    findOne: jest.fn().mockResolvedValue({ id: 1, email: 'a@a.com' }),
    update: jest.fn().mockResolvedValue({}),
    delete: jest.fn().mockResolvedValue({}),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useValue: mockRepo },
      ],
    }).compile();
    service = module.get(UsersService);
  });

  it('debe estar definido', () => expect(service).toBeDefined());

  it('findAll devuelve usuarios', async () => {
    expect(await service.findAll()).toEqual([{ id: 1, email: 'a@a.com' }]);
  });

  it('findOne devuelve usuario', async () => {
    expect(await service.findOne(1)).toEqual({ id: 1, email: 'a@a.com' });
  });

  it('findOne lanza NotFoundException si no existe', async () => {
    mockRepo.findOne.mockResolvedValueOnce(null);
    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });

  it('remove elimina usuario', async () => {
    expect(await service.remove(1)).toEqual({ message: 'Usuario eliminado correctamente' });
  });
});