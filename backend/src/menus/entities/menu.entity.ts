import { ApiProperty } from '@nestjs/swagger';

export class Menu {
  @ApiProperty({ description: 'Unique identifier for the menu item' })
  id: string;

  @ApiProperty({ description: 'Name of the menu item' })
  name: string;

  @ApiProperty({ description: 'Depth level in the hierarchy (0 for root)' })
  depth: number;

  @ApiProperty({ description: 'Parent menu ID (null for root items)', nullable: true })
  parentId: string | null;

  @ApiProperty({ description: 'Menu group identifier' })
  menuId: string;

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  updatedAt: Date;

  @ApiProperty({ description: 'Child menu items', type: [Menu], required: false })
  children?: Menu[];
}
