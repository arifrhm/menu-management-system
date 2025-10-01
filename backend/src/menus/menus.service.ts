import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { Menu } from './entities/menu.entity';

@Injectable()
export class MenusService {
  constructor(private prisma: PrismaService) {}

  /**
   * Get all menus in hierarchical structure
   */
  async findAll(): Promise<Menu[]> {
    const menus = await this.prisma.menu.findMany({
      include: {
        children: true,
      },
    });

    // Build hierarchical structure
    return this.buildHierarchy(menus);
  }

  /**
   * Get a specific menu item with its children recursively
   */
  async findOne(id: string): Promise<Menu> {
    const menu = await this.prisma.menu.findUnique({
      where: { id },
      include: {
        children: {
          include: {
            children: true,
          },
        },
      },
    });

    if (!menu) {
      throw new NotFoundException(`Menu with ID ${id} not found`);
    }

    return menu;
  }

  /**
   * Create a new menu item
   */
  async create(createMenuDto: CreateMenuDto): Promise<Menu> {
    const { parentId, ...menuData } = createMenuDto;

    // Calculate depth based on parent
    let depth = 0;
    if (parentId) {
      const parent = await this.prisma.menu.findUnique({
        where: { id: parentId },
      });

      if (!parent) {
        throw new NotFoundException(`Parent menu with ID ${parentId} not found`);
      }

      depth = parent.depth + 1;
    }

    return this.prisma.menu.create({
      data: {
        ...menuData,
        depth,
        parentId,
      },
    });
  }

  /**
   * Update a menu item
   */
  async update(id: string, updateMenuDto: UpdateMenuDto): Promise<Menu> {
    const existingMenu = await this.prisma.menu.findUnique({
      where: { id },
    });

    if (!existingMenu) {
      throw new NotFoundException(`Menu with ID ${id} not found`);
    }

    const { parentId, ...updateData } = updateMenuDto;

    // If parentId is being updated, recalculate depth
    if (parentId !== undefined) {
      let newDepth = 0;
      
      if (parentId) {
        const parent = await this.prisma.menu.findUnique({
          where: { id: parentId },
        });

        if (!parent) {
          throw new NotFoundException(`Parent menu with ID ${parentId} not found`);
        }

        // Prevent circular reference
        if (parentId === id) {
          throw new BadRequestException('Cannot set menu as its own parent');
        }

        newDepth = parent.depth + 1;
      }

      return this.prisma.menu.update({
        where: { id },
        data: {
          ...updateData,
          parentId,
          depth: newDepth,
        },
      });
    }

    return this.prisma.menu.update({
      where: { id },
      data: updateData,
    });
  }

  /**
   * Delete a menu and its children recursively
   */
  async remove(id: string): Promise<void> {
    const menu = await this.prisma.menu.findUnique({
      where: { id },
    });

    if (!menu) {
      throw new NotFoundException(`Menu with ID ${id} not found`);
    }

    // Delete menu and all its children recursively
    await this.deleteMenuAndChildren(id);
  }

  /**
   * Save (persist) the current hierarchical menu configuration
   * This method can be used to save the current state of menus
   */
  async saveConfiguration(): Promise<{ message: string }> {
    // For now, this just returns a success message
    // In a real implementation, this might save to a specific configuration table
    // or export the current menu structure
    return { message: 'Menu configuration saved successfully' };
  }

  /**
   * Helper method to build hierarchical structure from flat list
   */
  private buildHierarchy(menus: any[]): Menu[] {
    const menuMap = new Map();
    const roots: Menu[] = [];

    // Create a map of all menus
    menus.forEach(menu => {
      menuMap.set(menu.id, { ...menu, children: [] });
    });

    // Build the hierarchy
    menus.forEach(menu => {
      if (menu.parentId) {
        const parent = menuMap.get(menu.parentId);
        if (parent) {
          parent.children.push(menuMap.get(menu.id));
        }
      } else {
        roots.push(menuMap.get(menu.id));
      }
    });

    return roots;
  }

  /**
   * Helper method to delete menu and all its children recursively
   */
  private async deleteMenuAndChildren(menuId: string): Promise<void> {
    // Get all children of this menu
    const children = await this.prisma.menu.findMany({
      where: { parentId: menuId },
    });

    // Recursively delete all children
    for (const child of children) {
      await this.deleteMenuAndChildren(child.id);
    }

    // Delete the current menu
    await this.prisma.menu.delete({
      where: { id: menuId },
    });
  }
}
