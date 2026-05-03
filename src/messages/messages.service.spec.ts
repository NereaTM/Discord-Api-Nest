import { Test } from '@nestjs/testing';
import { MessagesService } from './messages.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Message } from './entities/message.entity';
import { ChannelsService } from '../channels/channels.service';
import { EncryptionService } from '../common/encryption.service';
import { NotFoundException } from '@nestjs/common';

describe('MessagesService', () => {
  let service: MessagesService;

  const mockRepo = {
    find: jest.fn().mockResolvedValue([]),
    findOneBy: jest.fn().mockResolvedValue({ id: 1, content: 'enc:hola' }),
    create: jest.fn().mockReturnValue({ id: 1 }),
    save: jest.fn().mockResolvedValue({ id: 1 }),
    update: jest.fn().mockResolvedValue({}),
    delete: jest.fn().mockResolvedValue({}),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        MessagesService,
        { provide: getRepositoryToken(Message), useValue: mockRepo },
        { provide: ChannelsService, useValue: { findOne: jest.fn().mockResolvedValue({ id: 1 }) } },
        { provide: EncryptionService, useValue: {
          encrypt: jest.fn((t: string) => `enc:${t}`),
          decrypt: jest.fn((t: string) => t.replace('enc:', '')),
        }},
      ],
    }).compile();
    service = module.get(MessagesService);
  });

  it('debe estar definido', () => expect(service).toBeDefined());

  it('findOne devuelve mensaje descifrado', async () => {
    const result = await service.findOne(1);
    expect(result.content).toBe('hola');
  });

  it('findOne lanza NotFoundException si no existe', async () => {
    mockRepo.findOneBy.mockResolvedValueOnce(null);
    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });

  it('remove elimina mensaje', async () => {
    mockRepo.findOneBy.mockResolvedValueOnce({ id: 1, content: 'enc:hola' });
    expect(await service.remove(1)).toEqual({ message: 'Mensaje eliminado correctamente' });
  });
});