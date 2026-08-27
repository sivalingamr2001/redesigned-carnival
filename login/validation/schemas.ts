import { z } from "zod";

const noAngleBrackets = (val: string) => !/[<>]/.test(val);
const noAngleBracketsMsg = "Cannot contain < or > characters";

const optionalCode10 = z.string().trim().max(10, "Max 10 characters")
  .regex(/^[A-Za-z0-9_-]*$/, "Letters, numbers, hyphen and underscore only")
  .optional().or(z.literal(""));

const name100 = z.string().trim().min(1, "Required").max(100, "Max 100 characters").refine(noAngleBrackets, noAngleBracketsMsg);
const remarks400 = z.string().trim().max(400, "Max 400 characters").refine(noAngleBrackets, noAngleBracketsMsg).optional().or(z.literal(""));

const employeeId = z.string().trim().min(3, "Min 3 characters").max(50, "Max 50 characters")
  .regex(/^[a-zA-Z0-9._-]+$/, "Letters, numbers, dot, hyphen and underscore only - no spaces (this becomes the login name)");

const fullName150 = z.string().trim().min(1, "Required").max(150, "Max 150 characters").refine(noAngleBrackets, noAngleBracketsMsg);
const email150 = z.string().trim().max(150, "Max 150 characters").email("Enter a valid email address").optional().or(z.literal(""));
const mobile20 = z.string().trim().max(20, "Max 20 characters").regex(/^\+?[0-9\s-]{7,20}$/, "Enter a valid phone number").optional().or(z.literal(""));
const hhmm = z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Use HH:mm (24-hour) format");
const allowlist500 = z.string().trim().max(500, "Max 500 characters").regex(/^[a-zA-Z0-9.,/_\s-]*$/, "Only letters, numbers, dots, commas, hyphens and slashes allowed").optional().or(z.literal(""));

export const passwordSchema = z.string().min(8, "At least 8 characters").max(128, "Max 128 characters")
  .regex(/[a-z]/, "At least one lowercase letter").regex(/[A-Z]/, "At least one uppercase letter").regex(/[0-9]/, "At least one number");

export function passwordStrength(pw: string): { score: number; label: string } {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^a-zA-Z0-9]/.test(pw)) score++;
  const labels = ["Very weak", "Weak", "Fair", "Good", "Strong"];
  return { score, label: labels[Math.min(score, labels.length - 1)] };
}

export const loginSchema = z.object({
  userName: z.string().trim().min(1, "Login name is required").max(50),
  password: z.string().min(1, "Password is required").max(128),
});
export type LoginFormValues = z.infer<typeof loginSchema>;

export const roleSchema = z.object({
  roleCode: optionalCode10,
  roleName: name100,
  sourceType: z.enum(["FRAMEWORK", "ADMIN", "USER", "DEVADMIN"]),
  remarks: remarks400,
  status: z.enum(["ACTIVE", "INACTIVE"]),
});
export type RoleFormValues = z.infer<typeof roleSchema>;

export const moduleSchema = z.object({
  moduleCode: optionalCode10,
  moduleName: name100,
  defaultMenu: name100.optional().or(z.literal("")),
  sortOrder: z.coerce.number().int().min(1).max(999),
  remarks: remarks400,
  status: z.enum(["ACTIVE", "INACTIVE"]),
});
export type ModuleFormValues = z.infer<typeof moduleSchema>;

export const menuSchema = z.object({
  menuCode: optionalCode10,
  displayName: name100,
  moduleId: z.coerce.number().int().positive("Select a module"),
  menuType: z.enum(["MASTER", "TRANSACTION", "REPORT"]),
  nature: z.enum(["FORM", "REPORT"]),
  sortOrder: z.coerce.number().int().min(1).max(999),
  status: z.enum(["ACTIVE", "INACTIVE"]),
});
export type MenuFormValues = z.infer<typeof menuSchema>;

const userBase = {
  userCode: optionalCode10,
  employeeId,
  fullName: fullName150,
  userType: z.enum(["EMPLOYEE", "CONTRACT", "CLIENT", "SUPPLIER", "CUSTOMER", "EXTERNAL"]),
  securityLevel: z.coerce.number().int().min(1, "Min 1").max(99, "Max 99"),
  roleId: z.coerce.number().int().positive("Select a role"),
  reportingTo: z.coerce.number().int().positive().nullable().optional(),
  validFrom: z.string().min(1, "Required"),
  validTo: z.string().nullable().optional().or(z.literal("")),
  status: z.enum(["ACTIVE", "INACTIVE"]),
  primaryEmail: email150,
  primaryMobile: mobile20,
  maxSessions: z.coerce.number().int().min(1, "Min 1").max(10, "Max 10"),
  loginWorkdaysOnly: z.enum(["Y", "N"]),
  loginFromTime: hhmm,
  loginToTime: hhmm,
  allowedMachines: allowlist500,
  allowedIps: allowlist500,
};

export const userCreateSchema = z.object({ ...userBase, password: passwordSchema });
export type UserCreateFormValues = z.infer<typeof userCreateSchema>;

export const userEditSchema = z.object({ ...userBase, password: z.union([passwordSchema, z.literal("")]).optional() });
export type UserEditFormValues = z.infer<typeof userEditSchema>;

export const accessRightsSchema = z.object({
  userId: z.coerce.number().int().positive("Select a user"),
  accessChannel: z.enum(["MOBILE", "SYSTEM", "BOTH"]),
  status: z.enum(["ACTIVE", "INACTIVE"]),
  remarks: remarks400,
});
export type AccessRightsFormValues = z.infer<typeof accessRightsSchema>;

export const orgUnitLimitSchema = z.coerce.number({ invalid_type_error: "Enter a number" }).min(0, "Cannot be negative").max(999_999_999, "Value too large");
