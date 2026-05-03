import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiBearerAuth('JWT')
@UseGuards(JwtAuthGuard)
@ApiTags('Messages')
@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @ApiOperation({ summary: 'Crear mensaje' })
  @Post()
  create(@Body() dto: CreateMessageDto, @Req() req) {
    return this.messagesService.create(dto, req.user);
  }

  @ApiOperation({ summary: 'Obtener mensajes de un canal' })
  @Get('channel/:channelId')
  findByChannel(@Param('channelId') channelId: string) {
    return this.messagesService.findByChannel(+channelId);
  }

  @ApiOperation({ summary: 'Obtener mensaje por id' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.messagesService.findOne(+id);
  }

  @ApiOperation({ summary: 'Actualizar mensaje por id' })
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateMessageDto) {
    return this.messagesService.update(+id, dto);
  }

  @ApiOperation({ summary: 'Eliminar mensaje por id' })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.messagesService.remove(+id);
  }
}