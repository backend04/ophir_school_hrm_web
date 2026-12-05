export interface EmployeeUserInfo {
  id?: number | string;
  name?: string;
  email?: string;
  phoneNo?: string;
  shortName?: string;
  role?: string;
  status?: string;
}

export interface EmployeeItem {
  id: string;
  userId?: number | string;
  fullName: string;
  phone?: string;
  department?: string;
  position?: string;
  user?: EmployeeUserInfo | null;
}

export interface EmployeePayload {
  name?: string;
  shortName?: string;
  fullName: string;
  email?: string;
  phoneNo?: string;
  phone?: string;
  department?: string;
  position?: string;
  role?: string;
}

const initialEmployees: EmployeeItem[] = [
  {
    id: '1',
    userId: 1,
    fullName: 'Aung Aung',
    phone: '09123456789',
    department: 'Human Resources',
    position: 'HR Officer',
    user: {
      id: 1,
      name: 'Aung Aung',
      email: 'aung.aung@company.com',
      phoneNo: '09123456789',
      shortName: 'Aung Aung',
      role: 'Hr',
      status: 'active',
    },
  },
  {
    id: '2',
    userId: 2,
    fullName: 'Su Su',
    phone: '09987654321',
    department: 'Finance',
    position: 'Accountant',
    user: {
      id: 2,
      name: 'Su Su',
      email: 'su.su@company.com',
      phoneNo: '09987654321',
      shortName: 'Su Su',
      role: 'Accountant',
      status: 'active',
    },
  },
];

let mockEmployees: EmployeeItem[] = [...initialEmployees];

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export async function mockGetEmployees(): Promise<EmployeeItem[]> {
  await delay();
  return [...mockEmployees];
}

export async function mockCreateEmployee(payload: EmployeePayload): Promise<EmployeeItem> {
  await delay();
  const newItem: EmployeeItem = {
    id: String(Date.now()),
    fullName: payload.fullName,
    phone: payload.phone ?? payload.phoneNo ?? '',
    department: payload.department ?? '',
    position: payload.position ?? '',
    user: {
      name: payload.name ?? payload.fullName,
      email: payload.email ?? '',
      phoneNo: payload.phoneNo ?? payload.phone ?? '',
      shortName: payload.shortName ?? '',
      role: payload.role ?? 'Hr',
      status: 'active',
    },
  };
  mockEmployees = [newItem, ...mockEmployees];
  return newItem;
}

export async function mockUpdateEmployee(
  id: string,
  payload: EmployeePayload
): Promise<EmployeeItem> {
  await delay();
  const existing = mockEmployees.find((item) => item.id === id);
  const updatedItem: EmployeeItem = {
    id,
    userId: existing?.userId,
    fullName: payload.fullName,
    phone: payload.phone ?? payload.phoneNo ?? existing?.phone ?? '',
    department: payload.department ?? existing?.department ?? '',
    position: payload.position ?? existing?.position ?? '',
    user: {
      ...existing?.user,
      name: payload.name ?? payload.fullName,
      phoneNo: payload.phoneNo ?? existing?.user?.phoneNo ?? '',
      role: payload.role ?? existing?.user?.role ?? 'Hr',
    },
  };
  mockEmployees = mockEmployees.map((item) => (item.id === id ? updatedItem : item));
  return updatedItem;
}

export async function mockDeleteEmployee(id: string): Promise<void> {
  await delay();
  mockEmployees = mockEmployees.filter((item) => item.id !== id);
}