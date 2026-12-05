import { useState, useEffect } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useEmployees } from '../../hooks/Employee/useEmployees';
import type {
  EmployeeItem,
  EmployeePayload,
} from '../../services/Employee/employeeService';

export const EMPLOYEE_ROLES = [
  'Admin',
  'Co-Admin',
  'Hr',
  'Cashier',
  'Accountant',
] as const;

export type EmployeeRole = (typeof EMPLOYEE_ROLES)[number];

interface EditEmployeeModalProps {
  employee: EmployeeItem | null;
  onClose: () => void;
  onSuccess?: () => void;
}

interface EditEmployeeFormState {
  name: string;
  fullName: string;
  phoneNo: string;
  phone: string;
  department: string;
  position: string;
  role: string;
}

const emptyForm: EditEmployeeFormState = {
  name: '',
  fullName: '',
  phoneNo: '',
  phone: '',
  department: '',
  position: '',
  role: 'Hr',
};

function normalizeRole(role?: string | null): EmployeeRole {
  if (role && (EMPLOYEE_ROLES as readonly string[]).includes(role)) {
    return role as EmployeeRole;
  }
  return 'Hr';
}

function mapEmployeeToForm(source: unknown): EditEmployeeFormState {
  const empRecord = (source as Record<string, unknown> | null | undefined) ?? {};
  const userRecord =
    (empRecord.user as Record<string, unknown> | null | undefined) ?? {};

  const fullName = String(empRecord.fullName ?? empRecord.employee_name ?? '');
  const name = String(userRecord.name ?? empRecord.name ?? fullName);
  const phoneNo = String(
    userRecord.phoneNo ?? empRecord.phoneNo ?? empRecord.phon_no ?? ''
  );
  const phone = String(empRecord.phone ?? empRecord.phon_no ?? phoneNo);
  const department = String(empRecord.department ?? '');
  const position = String(empRecord.position ?? '');
  const role = normalizeRole(
    (userRecord.role ?? empRecord.role) as string | undefined
  );

  return {
    name,
    fullName,
    phoneNo,
    phone,
    department,
    position,
    role,
  };
}

export function Edit({
  employee,
  onClose,
  onSuccess,
}: EditEmployeeModalProps) {
  const { getEmployeeById, updateEmployee, loading } = useEmployees();
  const [form, setForm] = useState<EditEmployeeFormState>(emptyForm);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!employee) {
      setForm(emptyForm);
      setFormError(null);
      return;
    }

    let cancelled = false;

    setForm(mapEmployeeToForm(employee));
    setFormError(null);
    setLoadingDetail(true);

    const loadEmployeeDetail = async () => {
      try {
        const detail = await getEmployeeById(employee.id);
        if (cancelled) return;
        if (detail) {
          setForm(mapEmployeeToForm(detail));
        }
      } catch (err) {
        if (cancelled) return;
        const message =
          err instanceof Error
            ? err.message
            : 'Unable to load employee details.';
        setFormError(message);
      } finally {
        if (!cancelled) {
          setLoadingDetail(false);
        }
      }
    };

    loadEmployeeDetail();

    return () => {
      cancelled = true;
    };
  }, [employee, getEmployeeById]);

  if (!employee) return null;

  const isBusy = loading || loadingDetail;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleClose = () => {
    if (isBusy) return;
    setFormError(null);
    onClose();
  };

  const UpdateEmployee = async () => {
    if (!employee) return;

    setFormError(null);

    const payload: EmployeePayload = {
      name: (form.name || '').trim() || (form.fullName || '').trim(),
      fullName: (form.fullName || '').trim(),
      phoneNo: (form.phoneNo || '').trim(),
      phone: (form.phone || '').trim() || (form.phoneNo || '').trim(),
      department: (form.department || '').trim(),
      position: (form.position || '').trim(),
      role: form.role || 'Hr',
    };

    try {
      await updateEmployee(String(employee.id), payload);
      onSuccess?.();
      onClose();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to update employee.';
      setFormError(message);
    }
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await UpdateEmployee();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl bg-white shadow-xl border border-slate-200 p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between pb-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Edit Employee
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {loadingDetail
                ? 'Loading employee details...'
                : 'Update the employee information below.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 text-lg leading-none cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Section Divider */}
        <div className="border-b border-blue-100 pb-1.5 mb-4">
          <span className="text-xs font-medium text-blue-600">
            Employee Information
          </span>
        </div>

        {formError && (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600"
          >
            {formError}
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <fieldset disabled={loadingDetail} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  name="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Display Name
                </label>
                <input
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter display name"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Phone No (Login / User) <span className="text-red-500">*</span>
                </label>
                <input
                  name="phoneNo"
                  type="text"
                  required
                  value={form.phoneNo}
                  onChange={handleChange}
                  placeholder="09xxxxxxxxx"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Contact Phone (Employee) <span className="text-red-500">*</span>
                </label>
                <input
                  name="phone"
                  type="text"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="09xxxxxxxxx"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Department <span className="text-red-500">*</span>
                </label>
                <input
                  name="department"
                  type="text"
                  required
                  value={form.department}
                  onChange={handleChange}
                  placeholder="e.g. Human Resources"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Position <span className="text-red-500">*</span>
                </label>
                <input
                  name="position"
                  type="text"
                  required
                  value={form.position}
                  onChange={handleChange}
                  placeholder="e.g. HR Officer"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Role <span className="text-red-500">*</span>
                </label>
                <select
                  name="role"
                  required
                  value={form.role}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
                >
                  {EMPLOYEE_ROLES.map((roleOption) => (
                    <option key={roleOption} value={roleOption}>
                      {roleOption}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </fieldset>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={handleClose}
              disabled={isBusy}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              onClick={UpdateEmployee}
              disabled={isBusy}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700 disabled:bg-blue-400 cursor-pointer"
            >
              {loading
                ? 'Updating...'
                : loadingDetail
                  ? 'Loading...'
                  : 'Update'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}