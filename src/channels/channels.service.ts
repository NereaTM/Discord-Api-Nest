import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Channel } from './entities/channel.entity';
import { CreateChannelDto } from './dto/create-channel.dto';
import { UpdateChannelDto } from './dto/update-channel.dto';
import { GuildsService } from '../guilds/guilds.service';

@Injectable()
export class ChannelsService {
  constructor(
    @InjectRepository(Channel)
    private readonly channelRepository: Repository<Channel>,
    private readonly guildsService: GuildsService,
  ) {}

  async create(dto: CreateChannelDto): Promise<Channel> {
    // Verificamos que el servidor existe antes de crear el canal
    const guild = await this.guildsService.findOne(dto.guildId);
    const channel = this.channelRepository.create({ name: dto.name, guild });
    return this.channelRepository.save(channel);
  }

  findAll(): Promise<Channel[]> {
    return this.channelRepository.find({ relations: ['guild'] });
  }

  async findOne(id: number): Promise<Channel> {
    const channel = await this.channelRepository.findOne({
      where: { id },
      relations: ['guild'],
    });
    if (!channel) throw new NotFoundException(`Canal ${id} no encontrado`);
    return channel;
  }

  async update(id: number, dto: UpdateChannelDto): Promise<Channel> {
    await this.findOne(id);
    await this.channelRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findOne(id);
    await this.channelRepository.delete(id);
    return { message: 'Canal eliminado correctamente' };
  }
}