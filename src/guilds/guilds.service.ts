import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Guild } from './entities/guild.entity';
import { User } from '../users/entities/user.entity';
import { CreateGuildDto } from './dto/create-guild.dto';
import { UpdateGuildDto } from './dto/update-guild.dto';

@Injectable()
export class GuildsService {
  constructor(
    @InjectRepository(Guild)
    private readonly guildRepository: Repository<Guild>,
  ) { }

  // Al crear un guild guardamos el usuario logueado como owner
  async create(dto: CreateGuildDto, owner: User): Promise<Guild> {
    const guild = this.guildRepository.create({ ...dto, owner });
    return this.guildRepository.save(guild);
  }

  findAll(): Promise<Guild[]> {
    return this.guildRepository.find();
  }

  async findOne(id: number): Promise<Guild> {
    const guild = await this.guildRepository.findOneBy({ id });
    if (!guild) throw new NotFoundException(`Servidor ${id} no encontrado`);
    return guild;
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findOne(id);
    await this.guildRepository.delete(id);
    return { message: 'Servidor eliminado correctamente' };
  }

  async update(id: number, dto: UpdateGuildDto): Promise<Guild> {
    await this.findOne(id);
    await this.guildRepository.update(id, dto);
    return this.findOne(id);
  }
}