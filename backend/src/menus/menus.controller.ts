import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Body, 
  Param, 
  HttpCode, 
  HttpStatus 
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { MenusService } from './menus.service';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { Menu } from './entities/menu.entity';

@ApiTags('menus')
@Controller('menus')
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  @ApiOperation({ summary: 'Get all menus in hierarchical structure' })
  @ApiResponse({ 
    status: 200, 
    description: 'Returns all menus in tree format',
    type: [Menu]
  })
  async findAll(): Promise<Menu[]> {
    return this.menusService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific menu item with its children' })
  @ApiParam({ name: 'id', description: 'Menu ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Returns the menu item with its children',
    type: Menu
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Menu not found' 
  })
  async findOne(@Param('id') id: string): Promise<Menu> {
    return this.menusService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new menu item' })
  @ApiResponse({ 
    status: 201, 
    description: 'Menu created successfully',
    type: Menu
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Invalid input data' 
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Parent menu not found' 
  })
  async create(@Body() createMenuDto: CreateMenuDto): Promise<Menu> {
    return this.menusService.create(createMenuDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a menu item' })
  @ApiParam({ name: 'id', description: 'Menu ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Menu updated successfully',
    type: Menu
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Invalid input data or circular reference' 
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Menu not found' 
  })
  async update(
    @Param('id') id: string,
    @Body() updateMenuDto: UpdateMenuDto,
  ): Promise<Menu> {
    return this.menusService.update(id, updateMenuDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a menu and its children recursively' })
  @ApiParam({ name: 'id', description: 'Menu ID' })
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiResponse({ 
    status: 204, 
    description: 'Menu and its children deleted successfully' 
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Menu not found' 
  })
  async remove(@Param('id') id: string): Promise<void> {
    return this.menusService.remove(id);
  }

  @Post('save')
  @ApiOperation({ summary: 'Save the current hierarchical menu configuration' })
  @ApiResponse({ 
    status: 201, 
    description: 'Menu configuration saved successfully' 
  })
  async saveConfiguration(): Promise<{ message: string }> {
    return this.menusService.saveConfiguration();
  }
}
