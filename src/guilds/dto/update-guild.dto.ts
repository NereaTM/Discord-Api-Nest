import { IsString, MinLength, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateGuildDto {
  @ApiPropertyOptional({ example: 'Nuevo nombre' })
  @IsOptional()
  @IsString()
  @MinLength(3)
  name?: string;
}