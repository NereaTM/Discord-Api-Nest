import { IsString, IsNumber, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMessageDto {
  @ApiProperty({ example: 'Hola a todos!' })
  @IsString()
  @MinLength(1)
  content: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  channelId: number;
}