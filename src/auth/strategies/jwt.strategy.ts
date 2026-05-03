import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      // Extrae el token del header Authorization: Bearer <token>
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // Si el token ha expirado lo rechaza
      ignoreExpiration: false,
      // El mismo secreto que usamos para firmarlo
      secretOrKey: config.get<string>('JWT_SECRET')!,
    });
  }

  // Este método se ejecuta después de verificar el token
  // Lo que retorna aquí se guarda en req.user
  async validate(payload: any) {
    return { id: payload.sub, email: payload.email, role: payload.role };
  }
}