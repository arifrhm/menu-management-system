import { MenuItem } from "@/types/menu";

export const sampleMenuData: MenuItem[] = [
  {
    id: "system-management-root",
    name: "system management",
    depth: 0,
    hasChildren: true,
    children: [
      {
        id: "system-management",
        name: "System Management",
        depth: 1,
        parentId: "system-management-root",
        hasChildren: true,
        children: [
          {
            id: "systems",
            name: "Systems",
            depth: 2,
            parentId: "system-management",
            hasChildren: true,
            children: [
              {
                id: "system-code",
                name: "System Code",
                depth: 3,
                parentId: "systems",
                hasChildren: true,
                children: [
                  {
                    id: "code-registration",
                    name: "Code Registration",
                    depth: 4,
                    parentId: "system-code",
                    hasChildren: false,
                  },
                  {
                    id: "code-registration-2",
                    name: "Code Registration - 2",
                    depth: 4,
                    parentId: "system-code",
                    hasChildren: false,
                  },
                ]
              },
              {
                id: "properties",
                name: "Properties",
                depth: 3,
                parentId: "systems",
                hasChildren: false,
              },
            ]
          },
          {
            id: "menus",
            name: "Menus",
            depth: 2,
            parentId: "system-management",
            hasChildren: true,
            children: [
              {
                id: "menu-registration",
                name: "Menu Registration",
                depth: 3,
                parentId: "menus",
                hasChildren: false,
              }
            ]
          },
          {
            id: "api-list",
            name: "API List",
            depth: 2,
            parentId: "system-management",
            hasChildren: true,
            children: [
              {
                id: "api-registration",
                name: "API Registration",
                depth: 3,
                parentId: "api-list",
                hasChildren: false,
              },
              {
                id: "api-edit",
                name: "API Edit",
                depth: 3,
                parentId: "api-list",
                hasChildren: false,
              }
            ]
          },
          {
            id: "users-groups",
            name: "Users & Groups",
            depth: 2,
            parentId: "system-management",
            hasChildren: true,
            children: [
              {
                id: "users",
                name: "Users",
                depth: 3,
                parentId: "users-groups",
                hasChildren: true,
                children: [
                  {
                    id: "user-account-registration",
                    name: "User Account Registration",
                    depth: 4,
                    parentId: "users",
                    hasChildren: false,
                  }
                ]
              },
              {
                id: "groups",
                name: "Groups",
                depth: 3,
                parentId: "users-groups",
                hasChildren: true,
                children: [
                  {
                    id: "user-group-registration",
                    name: "User Group Registration",
                    depth: 4,
                    parentId: "groups",
                    hasChildren: false,
                  }
                ]
              },
              {
                id: "auth-agreement",
                name: "사용자 승인",
                depth: 3,
                parentId: "users-groups",
                hasChildren: true,
                children: [
                  {
                    id: "auth-agreement-detail",
                    name: "사용자 승인 상세",
                    depth: 4,
                    parentId: "auth-agreement",
                    hasChildren: false,
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];

export const menuOptions = [
  { value: "system-management", label: "system management" },
  { value: "user-management", label: "user management" },
  { value: "content-management", label: "content management" },
];