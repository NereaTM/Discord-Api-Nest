import { IsString, MinLength, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateChannelDto {
  @ApiProperty({ example: 'general' })
  @IsString()
  @MinLength(3)
  name: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  guildId: number;
}