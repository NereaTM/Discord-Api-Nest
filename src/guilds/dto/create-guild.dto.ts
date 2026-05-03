import { IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGuildDto {
  @ApiProperty({ example: 'Mi servidor' })
  @IsString()
  @MinLength(3)
  name: string;
}