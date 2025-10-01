import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Bersihkan data lama
  await prisma.menu.deleteMany();

  // 1. Root
  const root = await prisma.menu.create({
    data: {
      name: 'system management',
      depth: 0,
      menuId: '00000000-0000-0000-0000-000000000000', // Temporary ID for root
    },
  });

  // gunakan UUID dari root sebagai menuId global untuk turunannya
  const menuId = root.id;

  // 2. System Management
  const systemManagement = await prisma.menu.create({
    data: {
      name: 'System Management',
      depth: 1,
      parentId: root.id,
      menuId,
    },
  });

  // 3. Systems
  const systems = await prisma.menu.create({
    data: {
      name: 'Systems',
      depth: 2,
      parentId: systemManagement.id,
      menuId,
    },
  });

  // 4. System Code
  const systemCode = await prisma.menu.create({
    data: {
      name: 'System Code',
      depth: 3,
      parentId: systems.id,
      menuId,
    },
  });

  await prisma.menu.create({
    data: {
      name: 'Code Registration',
      depth: 4,
      parentId: systemCode.id,
      menuId,
    },
  });

  await prisma.menu.create({
    data: {
      name: 'Code Registration - 2',
      depth: 3,
      parentId: systems.id,
      menuId,
    },
  });

  await prisma.menu.create({
    data: {
      name: 'Properties',
      depth: 3,
      parentId: systems.id,
      menuId,
    },
  });

  const menus = await prisma.menu.create({
    data: {
      name: 'Menus',
      depth: 3,
      parentId: systems.id,
      menuId,
    },
  });

  await prisma.menu.create({
    data: {
      name: 'Menu Registration',
      depth: 4,
      parentId: menus.id,
      menuId,
    },
  });

  const apiList = await prisma.menu.create({
    data: {
      name: 'API List',
      depth: 3,
      parentId: systems.id,
      menuId,
    },
  });

  await prisma.menu.createMany({
    data: [
      {
        name: 'API Registration',
        depth: 4,
        parentId: apiList.id,
        menuId,
      },
      {
        name: 'API Edit',
        depth: 4,
        parentId: apiList.id,
        menuId,
      },
    ],
  });

  const usersGroups = await prisma.menu.create({
    data: {
      name: 'Users & Groups',
      depth: 3,
      parentId: systems.id,
      menuId,
    },
  });

  const users = await prisma.menu.create({
    data: {
      name: 'Users',
      depth: 4,
      parentId: usersGroups.id,
      menuId,
    },
  });

  await prisma.menu.create({
    data: {
      name: 'User Account Registration',
      depth: 5,
      parentId: users.id,
      menuId,
    },
  });

  const groups = await prisma.menu.create({
    data: {
      name: 'Groups',
      depth: 4,
      parentId: usersGroups.id,
      menuId,
    },
  });

  await prisma.menu.create({
    data: {
      name: 'User Group Registration',
      depth: 5,
      parentId: groups.id,
      menuId,
    },
  });

  const approval = await prisma.menu.create({
    data: {
      name: '사용자 승인',
      depth: 4,
      parentId: usersGroups.id,
      menuId,
    },
  });

  await prisma.menu.create({
    data: {
      name: '사용자 승인 상세',
      depth: 5,
      parentId: approval.id,
      menuId,
    },
  });
}

main()
  .then(async () => {
    console.log('✅ Seeding selesai');
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
