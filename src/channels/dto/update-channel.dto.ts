import { IsString, MinLength, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateChannelDto {
  @ApiPropertyOptional({ example: 'nuevo-nombre' })
  @IsOptional()
  @IsString()
  @MinLength(3)
  name?: string;
}