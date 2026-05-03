import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    // Se inyecta el repositorio USER para hablar con la DB
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    // Se inyecta jwt para los tokens
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    // Miro si el email no existe en la base de datos
    const exists = await this.userRepository.findOneBy({ email: dto.email });
    if (exists) throw new ConflictException('El email ya está registrado');

    // Hasheo la contraseña
    const hashed = await bcrypt.hash(dto.password, 10);
    // Se crea el usuario y guarda en la BD
    const user = this.userRepository.create({ email: dto.email, password: hashed });
    await this.userRepository.save(user);

    return { message: 'Usuario registrado correctamente' };
  }

  async login(dto: LoginDto) {
    // Buscamos el usuario por email
    const user = await this.userRepository.findOneBy({ email: dto.email });
    if (!user) throw new UnauthorizedException('Credenciales inválidas');

    // Se compara la contraseña para ver si es valida
    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid) throw new UnauthorizedException('Credenciales inválidas');

    // se crea el token
    const payload = { sub: user.id, email: user.email, role: user.role };
    const token = this.jwtService.sign(payload);

    return { access_token: token };
  }
}