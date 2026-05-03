import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ChannelsService } from './channels.service';
import { CreateChannelDto } from './dto/create-channel.dto';
import { UpdateChannelDto } from './dto/update-channel.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { GuildOwnerGuard } from '../auth/guards/guild-owner.guard';


@ApiBearerAuth('JWT')
@UseGuards(JwtAuthGuard)
@ApiTags('Channels')
@Controller('channels')
export class ChannelsController {
  constructor(private readonly channelsService: ChannelsService) { }

  @ApiOperation({ summary: 'Crear canal' })
  @Post()
  create(@Body() dto: CreateChannelDto) {
    return this.channelsService.create(dto);
  }

  @ApiOperation({ summary: 'Obtener todos los canales' })
  @Get()
  findAll() {
    return this.channelsService.findAll();
  }

  @ApiOperation({ summary: 'Obtener canal por id' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.channelsService.findOne(+id);
  }

  @ApiOperation({ summary: 'Actualizar canal por id' })
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateChannelDto) {
    return this.channelsService.update(+id, dto);
  }

  @ApiOperation({ summary: 'Eliminar canal por id (solo owner del servidor)' })
  @UseGuards(JwtAuthGuard, GuildOwnerGuard)
  @Delete(':id/guild/:guildId')
  remove(@Param('id') id: string, @Param('guildId') guildId: string) {
    return this.channelsService.remove(+id);
  }
}