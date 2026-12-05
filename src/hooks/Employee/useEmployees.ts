import { useState, useEffect, useCallback } from 'react';
import type { EmployeeItem, EmployeePayload } from '../../services/Employee/employeeService';
import {
  getEmployeesApi,
  getEmployeeByIdApi,
  createEmployeeApi,
  updateEmployeeApi,
  deleteEmployeeApi,
} from '../../services/Employee/employeeService';

export function useEmployees() {
  const [employees, setEmployees] = useState<EmployeeItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getEmployeesApi();
      setEmployees(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load employees.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const getEmployeeById = useCallback(async (id: string | number) => {
    setLoading(true);
    setError(null);
    try {
      const employee = await getEmployeeByIdApi(id);
      return employee;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to fetch employee details.';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createEmployee = useCallback(async (payload: EmployeePayload) => {
    setLoading(true);
    setError(null);
    try {
      const created = await createEmployeeApi(payload);
      setEmployees((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create employee.';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateEmployee = useCallback(async (id: string, payload: EmployeePayload) => {
    setLoading(true);
    setError(null);
    try {
      const updated = await updateEmployeeApi(id, payload);
      setEmployees((prev) => prev.map((item) => (item.id === id ? updated : item)));
      return updated;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update employee.';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteEmployee = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await deleteEmployeeApi(id);
      setEmployees((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete employee.';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    employees,
    loading,
    error,
    fetchEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee,
  };
}