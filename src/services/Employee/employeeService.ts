import { api } from '../api';
import errorHandler from '../../utils/error-handler';
import {
  mockGetEmployees,
  mockCreateEmployee,
  mockUpdateEmployee,
  mockDeleteEmployee,
} from '../../data/Employee/employeeMock';

import type { EmployeeItem, EmployeePayload } from '../../data/Employee/employeeMock';
export type { EmployeeItem, EmployeePayload };

const USE_MOCK = false;
const EMPLOYEE_ENDPOINTS = {
  getAll: '/api/employees/GetAllEmployee',
  getById: (id: string | number) => `/api/employees/GetEmployeeById/${id}`,
  create: '/api/employees/CreateEmployee',
  update: (id: string | number) => `/api/employees/UpdateEmployee/${id}`,
  delete: (id: string | number) => `/api/employees/DeleteEmployee/${id}`,
};

export async function getEmployeesApi(): Promise<EmployeeItem[]> {
  try {
    if (USE_MOCK) {
      return await mockGetEmployees();
    }
    const res = await api.get(EMPLOYEE_ENDPOINTS.getAll);
    return res.data?.data ?? res.data ?? [];
  } catch (err) {
    throw new Error(errorHandler(err));
  }
}

export async function getEmployeeByIdApi(id: string | number): Promise<EmployeeItem | null> {
  try {
    if (USE_MOCK) {
      const list = await mockGetEmployees();
      return list.find((item) => String(item.id) === String(id)) ?? null;
    }
    const res = await api.get(EMPLOYEE_ENDPOINTS.getById(id));
    return res.data?.data ?? res.data ?? null;
  } catch (err) {
    throw new Error(errorHandler(err));
  }
}

export async function createEmployeeApi(payload: EmployeePayload): Promise<EmployeeItem> {
  try {
    if (USE_MOCK) {
      return await mockCreateEmployee(payload);
    }
    const res = await api.post(EMPLOYEE_ENDPOINTS.create, payload);
    return res.data?.data ?? res.data;
  } catch (err) {
    throw new Error(errorHandler(err));
  }
}

export async function updateEmployeeApi(
  id: string | number,
  payload: EmployeePayload
): Promise<EmployeeItem> {
  try {
    if (USE_MOCK) {
      return await mockUpdateEmployee(String(id), payload);
    }
    const res = await api.patch(EMPLOYEE_ENDPOINTS.update(id), payload);
    return res.data?.data ?? res.data;
  } catch (err) {
    throw new Error(errorHandler(err));
  }
}

export async function deleteEmployeeApi(id: string | number): Promise<void> {
  try {
    if (USE_MOCK) {
      await mockDeleteEmployee(String(id));
      return;
    }
    await api.delete(EMPLOYEE_ENDPOINTS.delete(id));
  } catch (err) {
    throw new Error(errorHandler(err));
  }
}