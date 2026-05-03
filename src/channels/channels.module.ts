import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChannelsService } from './channels.service';
import { ChannelsController } from './channels.controller';
import { Channel } from './entities/channel.entity';
import { AuthModule } from '../auth/auth.module';
import { GuildsModule } from '../guilds/guilds.module';
import { GuildOwnerGuard } from '../auth/guards/guild-owner.guard';

@Module({
  imports: [
    TypeOrmModule.forFeature([Channel]),
    AuthModule,
    // Necesitamos GuildsService para verificar que el servidor existe
    GuildsModule,
  ],
  providers: [ChannelsService, GuildOwnerGuard],
  controllers: [ChannelsController],
  exports: [ChannelsService],
})
export class ChannelsModule {}