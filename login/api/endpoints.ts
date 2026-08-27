import { apiClient } from "./client";
import type {
  RoleModel, ModuleModel, MenuModel, UserModel, RoleMenuModel, ModuleAccessModel,
  OperatingUnitModel, OrganizationModel, UserAccessRightsModel, ProcedureResult, LoginResponse,
} from "@/types/models";

export const authApi = {
  login: (userName: string, password: string) =>
    apiClient.post<LoginResponse>("/auth/login", { userName, password }),
  logout: () => apiClient.post<void>("/auth/logout"),
};

export const rolesApi = {
  list: () => apiClient.get<RoleModel[]>("/roles"),
  get: (id: number) => apiClient.get<RoleModel>(`/roles/${id}`),
  create: (data: Partial<RoleModel>) => apiClient.post<ProcedureResult>("/roles", data),
  update: (id: number, data: Partial<RoleModel>) => apiClient.put<ProcedureResult>(`/roles/${id}`, data),
  remove: (id: number) => apiClient.delete<ProcedureResult>(`/roles/${id}`),
};

export const modulesApi = {
  list: () => apiClient.get<ModuleModel[]>("/modules"),
  get: (id: number) => apiClient.get<ModuleModel>(`/modules/${id}`),
  create: (data: Partial<ModuleModel>) => apiClient.post<ProcedureResult>("/modules", data),
  update: (id: number, data: Partial<ModuleModel>) => apiClient.put<ProcedureResult>(`/modules/${id}`, data),
  remove: (id: number) => apiClient.delete<ProcedureResult>(`/modules/${id}`),
};

export const menusApi = {
  list: (moduleId?: number) => apiClient.get<MenuModel[]>(`/menus${moduleId ? `?moduleId=${moduleId}` : ""}`),
  get: (id: number) => apiClient.get<MenuModel>(`/menus/${id}`),
  create: (data: Partial<MenuModel>) => apiClient.post<ProcedureResult>("/menus", data),
  update: (id: number, data: Partial<MenuModel>) => apiClient.put<ProcedureResult>(`/menus/${id}`, data),
  remove: (id: number) => apiClient.delete<ProcedureResult>(`/menus/${id}`),
};

export const usersApi = {
  list: () => apiClient.get<UserModel[]>("/users"),
  verifyEmployee: (employeeId: string) =>
    apiClient.get<{ found: boolean; employeeName: string | null }>(`/users/verify-employee/${encodeURIComponent(employeeId)}`),
  get: (id: number) => apiClient.get<UserModel>(`/users/${id}`),
  create: (data: Partial<UserModel>) => apiClient.post<ProcedureResult>("/users", data),
  update: (id: number, data: Partial<UserModel>) => apiClient.put<ProcedureResult>(`/users/${id}`, data),
  changePassword: (id: number, newPassword: string) =>
    apiClient.put<ProcedureResult>(`/users/${id}/password`, { newPassword }),
  remove: (id: number) => apiClient.delete<ProcedureResult>(`/users/${id}`),
};

export const roleMenuApi = {
  list: () => apiClient.get<RoleMenuModel[]>("/role-menu"),
  listByRole: (roleId: number) => apiClient.get<RoleMenuModel[]>(`/role-menu/by-role/${roleId}`),
  listModuleAccess: () => apiClient.get<ModuleAccessModel[]>("/role-menu/module-access"),
  listModuleAccessByRole: (roleId: number) =>
    apiClient.get<ModuleAccessModel[]>(`/role-menu/module-access/by-role/${roleId}`),
  getRestrictedColumns: (menuId: number) => apiClient.get<string[]>(`/role-menu/restricted-columns/${menuId}`),
  save: (data: RoleMenuModel) => apiClient.post<ProcedureResult>("/role-menu", data),
  remove: (id: number) => apiClient.delete<ProcedureResult>(`/role-menu/${id}`),
};

export const orgUnitsApi = {
  listOperatingUnits: () => apiClient.get<OperatingUnitModel[]>("/org-units/operating-units"),
  listOrganizations: (operatingUnit: number) =>
    apiClient.get<OrganizationModel[]>(`/org-units/organizations?operatingUnit=${encodeURIComponent(operatingUnit)}`),
};

export const userAccessRightsApi = {
  list: () => apiClient.get<UserAccessRightsModel[]>("/user-access-rights"),
  getByUser: (userId: number) => apiClient.get<UserAccessRightsModel>(`/user-access-rights/by-user/${userId}`),
  save: (data: UserAccessRightsModel) => apiClient.post<ProcedureResult>("/user-access-rights", data),
  removeAllForUser: (userId: number) => apiClient.delete<ProcedureResult>(`/user-access-rights/by-user/${userId}`),
};
