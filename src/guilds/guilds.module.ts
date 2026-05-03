import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GuildsService } from './guilds.service';
import { GuildsController } from './guilds.controller';
import { Guild } from './entities/guild.entity';
import { AuthModule } from '../auth/auth.module';
import { GuildOwnerGuard } from '../auth/guards/guild-owner.guard';

@Module({
  imports: [
    TypeOrmModule.forFeature([Guild]),
    AuthModule,
  ],
  providers: [GuildsService, GuildOwnerGuard],
  controllers: [GuildsController],
  exports: [GuildsService],
})
export class GuildsModule {}