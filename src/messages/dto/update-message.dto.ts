import { IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateMessageDto {
  @ApiProperty({ example: 'Mensaje editado' })
  @IsString()
  @MinLength(1)
  content: string;
}