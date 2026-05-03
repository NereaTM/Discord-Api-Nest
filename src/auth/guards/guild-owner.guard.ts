import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { GuildsService } from '../../guilds/guilds.service';

@Injectable()
export class GuildOwnerGuard implements CanActivate {
  constructor(private readonly guildsService: GuildsService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    // El id del guild viene del parámetro de la ruta
    const guildId = +(request.params.guildId || request.params.id);

    const guild = await this.guildsService.findOne(guildId);

    // Comparamos el owner del guild con el usuario logueado
    if (guild.owner.id !== user.id) {
      throw new ForbiddenException('Solo el owner puede realizar esta acción');
    }

    return true;
  }
}