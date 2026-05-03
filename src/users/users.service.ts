import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }

  // Devuelve todos los usuarios sin la contraseña
  async findAll() {
    return this.userRepository.find({
      select: ['id', 'email', 'role'],
    });
  }

  // Busca un usuario por id, lanza 404 si no existe
  async findOne(id: number) {
    const user = await this.userRepository.findOne({
      where: { id },
      select: ['id', 'email', 'role'],
    });
    if (!user) throw new NotFoundException(`Usuario ${id} no encontrado`);
    return user;
  }

  // Editar un usuario por id
  async update(id: number, dto: UpdateUserDto) {
    await this.findOne(id);

    // Si mandan nueva contraseña la hasheamos antes de guardar
    if (dto.password) {
      dto.password = await bcrypt.hash(dto.password, 10);
    }

    await this.userRepository.update(id, dto);
    return this.findOne(id);
  }

  // Elimina un usuario por id
  async remove(id: number) {
    await this.findOne(id);
    await this.userRepository.delete(id);
    return { message: 'Usuario eliminado correctamente' };
  }

}