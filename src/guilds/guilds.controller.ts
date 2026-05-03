import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { GuildsService } from './guilds.service';
import { CreateGuildDto } from './dto/create-guild.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UpdateGuildDto } from './dto/update-guild.dto';
import { GuildOwnerGuard } from '../auth/guards/guild-owner.guard';

@ApiBearerAuth('JWT')
@UseGuards(JwtAuthGuard)
@ApiTags('Guilds')
@Controller('guilds')
export class GuildsController {
  constructor(private readonly guildsService: GuildsService) { }

  @ApiOperation({ summary: 'Crear servidor' })
  @Post()
  create(@Body() dto: CreateGuildDto, @Req() req) {
    // req.user lo inyecta el JwtAuthGuard automáticamente
    return this.guildsService.create(dto, req.user);
  }

  @ApiOperation({ summary: 'Obtener todos los servidores' })
  @Get()
  findAll() {
    return this.guildsService.findAll();
  }

  @ApiOperation({ summary: 'Obtener servidor por id' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.guildsService.findOne(+id);
  }

  @ApiOperation({ summary: 'Eliminar servidor por id (solo owner)' })
  @UseGuards(JwtAuthGuard, GuildOwnerGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.guildsService.remove(+id);
  }

  @ApiOperation({ summary: 'Actualizar servidor por id' })
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateGuildDto) {
    return this.guildsService.update(+id, dto);
  }
}