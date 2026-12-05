import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useEmployees } from '../../hooks/Employee/useEmployees';
import type { EmployeePayload } from '../../services/Employee/employeeService';

export const EMPLOYEE_ROLES = [
  'Admin',
  'Co-Admin',
  'Hr',
  'Cashier',
  'Accountant',
] as const;

export type EmployeeRole = (typeof EMPLOYEE_ROLES)[number];

interface CreateEmployeeModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

interface CreateEmployeeFormState {
  name: string;
  shortName: string;
  fullName: string;
  email: string;
  phoneNo: string;
  phone: string;
  department: string;
  position: string;
  role: string;
}

const emptyForm: CreateEmployeeFormState = {
  name: '',
  shortName: '',
  fullName: '',
  email: '',
  phoneNo: '',
  phone: '',
  department: '',
  position: '',
  role: 'Hr',
};

export function Create({
  open,
  onClose,
  onSuccess,
}: CreateEmployeeModalProps) {
  const { createEmployee, loading } = useEmployees();
  const [form, setForm] = useState<CreateEmployeeFormState>(emptyForm);
  const [formError, setFormError] = useState<string | null>(null);

  if (!open) return null;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleClose = () => {
    if (loading) return;
    setFormError(null);
    setForm(emptyForm);
    onClose();
  };

  const SaveEmployee = async () => {
    if (loading) return;

    setFormError(null);

    const payload: EmployeePayload = {
      name: (form.name || '').trim() || (form.fullName || '').trim(),
      shortName: (form.shortName || '').trim(),
      fullName: (form.fullName || '').trim(),
      email: (form.email || '').trim(),
      phoneNo: (form.phoneNo || '').trim(),
      phone: (form.phone || '').trim() || (form.phoneNo || '').trim(),
      department: (form.department || '').trim(),
      position: (form.position || '').trim(),
      role: form.role || 'Hr',
    };

    try {
      await createEmployee(payload);
      setForm(emptyForm);
      onSuccess?.();
      onClose();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to create employee.';
      setFormError(message);
    }
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await SaveEmployee();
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
              Create
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Fill in the information below to add a new employee.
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
                placeholder="Enter display name (optional)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Short Name <span className="text-red-500">*</span>
              </label>
              <input
                name="shortName"
                type="text"
                required
                value={form.shortName}
                onChange={handleChange}
                placeholder="e.g. Mg Mg"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Email 
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="employee@company.com"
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
                placeholder="09xxxxxxxxx (optional)"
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

          
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              onClick={SaveEmployee}
              disabled={loading}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700 disabled:bg-blue-400 cursor-pointer"
            >
              {loading ? 'Saving...' : 'Save Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}