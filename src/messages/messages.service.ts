import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './entities/message.entity';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { ChannelsService } from '../channels/channels.service';
import { User } from '../users/entities/user.entity';
import { EncryptionService } from '../common/encryption.service';

@Injectable()
export class MessagesService {
  constructor(
    @InjectRepository(Message)
    private readonly messageRepository: Repository<Message>,
    private readonly channelsService: ChannelsService,
    private readonly encryptionService: EncryptionService,
  ) {}

async create(dto: CreateMessageDto, author: User): Promise<Message> {
    // Verificamos que el canal existe antes de crear el mensaje
    const channel = await this.channelsService.findOne(dto.channelId);
    const message = this.messageRepository.create({
      // Ciframos el contenido antes de guardarlo
      content: this.encryptionService.encrypt(dto.content),
      channel,
      author,
    });
    return this.messageRepository.save(message);
  }

  // Devuelve todos los mensajes de un canal
  async findByChannel(channelId: number): Promise<Message[]> {
    const messages = await this.messageRepository.find({
      where: { channel: { id: channelId } },
      order: { createdAt: 'ASC' },
    });
    // Desciframos cada mensaje antes de devolverlo
    return messages.map(msg => ({
      ...msg,
      content: this.encryptionService.decrypt(msg.content),
    }));
  }


  async findOne(id: number): Promise<Message> {
    const message = await this.messageRepository.findOneBy({ id });
    if (!message) throw new NotFoundException(`Mensaje ${id} no encontrado`);
    // Desciframos antes de devolver
    return {
      ...message,
      content: this.encryptionService.decrypt(message.content),
    };
  }

  async update(id: number, dto: UpdateMessageDto): Promise<Message> {
    await this.findOne(id);
    await this.messageRepository.update(id, {
      // Ciframos el nuevo contenido
      content: this.encryptionService.encrypt(dto.content),
    });
    return this.findOne(id);
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findOne(id);
    await this.messageRepository.delete(id);
    return { message: 'Mensaje eliminado correctamente' };
  }
}