import { useState } from 'react';
import { useEmployees } from '../../hooks/Employee/useEmployees';
import type {
  EmployeeItem,
} from '../../services/Employee/employeeService';
import { Create } from './Create';
import { Edit } from './Edit';

export function Employee() {
  const {
    employees,
    loading,
    error,
    fetchEmployees,
    deleteEmployee,
  } = useEmployees();

  const [openCreate, setOpenCreate] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<EmployeeItem | null>(
    null
  );
  const [localError, setLocalError] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (loading) return;
    setLocalError(null);
    try {
      await deleteEmployee(id);
      await fetchEmployees();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to delete employee.';
      setLocalError(message);
    }
  };

  const displayError = localError ?? error;

  return (
    <div className="space-y-5 p-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">
            Employee Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage employee list, add new records, or edit existing ones.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpenCreate(true)}
            className="rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 cursor-pointer"
          >
            + Add
          </button>
        </div>
      </div>

      {displayError && (
        <div
          role="alert"
          className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-600"
        >
          {displayError}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Full Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Department / Position</th>
              <th className="px-4 py-3">Phone No</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {employees.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-6 text-center text-slate-400"
                >
                  {loading ? 'Loading employees...' : 'No employees found.'}
                </td>
              </tr>
            ) : (
              employees.map((item) => {
                const emp = item as unknown as Record<string, unknown>;
                const user =
                  (emp.user as Record<string, unknown> | null | undefined) ??
                  {};

                const fullName = String(
                  emp.fullName ?? emp.employee_name ?? '-'
                );
                const email = String(
                  user.email ?? emp.email ?? emp.employee_email ?? '-'
                );
                const deptPos = [emp.department, emp.position]
                  .filter(Boolean)
                  .join(' - ') || String(emp.address ?? '-');
                const phoneNo = String(
                  user.phoneNo ?? emp.phone ?? emp.phon_no ?? '-'
                );
                const role = String(user.role ?? emp.role ?? '-');

                return (
                  <tr key={String(item.id)} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3 font-medium text-slate-800">
                      {fullName}
                    </td>
                    <td className="px-4 py-3">{email}</td>
                    <td className="px-4 py-3">{deptPos}</td>
                    <td className="px-4 py-3">{phoneNo}</td>
                    <td className="px-4 py-3">{role}</td>
                    <td className="px-4 py-3 space-x-2">
                      <button
                        type="button"
                        onClick={() => setEditingEmployee(item)}
                        className="rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-medium px-3 py-1.5 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(String(item.id))}
                        className="rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-3 py-1.5 cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      
      <Create
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        onSuccess={() => fetchEmployees()}
      />

      <Edit
        employee={editingEmployee}
        onClose={() => setEditingEmployee(null)}
        onSuccess={() => fetchEmployees()}
      />
    </div>
  );
}