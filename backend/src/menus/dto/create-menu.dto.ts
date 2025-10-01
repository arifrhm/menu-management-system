import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';

export class CreateMenuDto {
  @ApiProperty({ description: 'Name of the menu item' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ 
    description: 'Parent menu ID (optional, null for root items)', 
    required: false,
    nullable: true 
  })
  @IsOptional()
  @IsUUID()
  parentId?: string | null;

  @ApiProperty({ description: 'Menu group identifier' })
  @IsString()
  @IsNotEmpty()
  menuId: string;
}
