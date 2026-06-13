import Card from '@/components/ui/Card';
import { useState, useEffect } from 'react';
import { getUserDetails } from '@/services/apis/Profile';
import { changePassword } from '@/services/apis/Profile';

// ── Eye icon toggle ──────────────────────────────────────────────────────────
const EyeIcon = ({ open }) =>
  open ? (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ) : (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  );

// ── Password input with show/hide toggle ─────────────────────────────────────
function PasswordField({ label, name, value, onChange, error }) {
  const [show, setShow] = useState(false);
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-(--color-text-light)">{label}</label>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          name={name}
          value={value}
          onChange={onChange}
          className={`w-full rounded-lg border px-3 py-2.5 pr-10 text-sm bg-transparent text-(--color-text-light)
            focus:outline-none focus:ring-2 focus:ring-(--color-primary)/40 transition
            ${error ? 'border-red-400' : 'border-(--color-border-light)'}`}
          placeholder="••••••••"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-(--color-subtext-light) hover:text-(--color-primary)"
        >
          <EyeIcon open={show} />
        </button>
      </div>
      {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
    </div>
  );
}

// ── Main AccountInfo component ───────────────────────────────────────────────
export default function AccountInfo() {
  const [info, setInfo] = useState({ ownerName: '', ownerEmail: '', createdAt: null });
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const load = async () => {
      const result = await getUserDetails();
      if (result?.success && result.data) {
        setInfo({
          ownerName: result.data.username || 'Owner',
          ownerEmail: result.data.email || '',
          createdAt: result.data.restaurant?.createdAt || null,
        });
      }
      setIsLoading(false);
    };
    load();
  }, []);

  const formattedDate = info.createdAt
    ? new Date(info.createdAt).toLocaleDateString('en-IN', {
        year: 'numeric', month: 'long', day: 'numeric',
      })
    : null;

  const initials = info.ownerName
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <>
      <div className="flex flex-col gap-4">
        {/* Account Card */}
        <Card className="p-6">
          <h3 className="text-2xl font-bold font-cursive border-b border-dashed border-(--color-border-light) pb-4 mb-5">
            Account
          </h3>

          {isLoading ? (
            <div className="animate-pulse space-y-3">
              <div className="h-12 w-12 rounded-full bg-(--color-border-light)" />
              <div className="h-4 bg-(--color-border-light) rounded w-2/3" />
              <div className="h-3 bg-(--color-border-light) rounded w-1/2" />
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-(--color-primary) flex items-center justify-center text-white font-bold text-lg shrink-0">
                {initials}
              </div>
              <div>
                <p className="font-bold text-base">{info.ownerName}</p>
                <p className="text-sm text-(--color-subtext-light)">{info.ownerEmail}</p>
              </div>
            </div>
          )}

          {formattedDate && (
            <p className="text-xs text-(--color-subtext-light) mt-4 pt-4 border-t border-(--color-border-light)">
              Member since {formattedDate}
            </p>
          )}
        </Card>

        {/* Danger Zone */}
        <Card className="p-6 border border-red-200">
          <h3 className="text-lg font-bold font-cursive text-red-600 mb-1">Security</h3>
          <p className="text-sm text-(--color-subtext-light) mb-4">
            Keep your account secure by updating your password regularly.
          </p>
          <button
            className="w-full py-2.5 rounded-lg border border-red-300 text-red-600 text-sm font-semibold hover:bg-red-50 transition-colors"
            onClick={() => setShowModal(true)}
          >
            Change Password
          </button>
        </Card>
      </div>

      {/* Change Password Modal */}
      {showModal && (
        <ChangePasswordModal onClose={() => setShowModal(false)} />
      )}
    </>
  );
}

// ── Change Password Modal ────────────────────────────────────────────────────
function ChangePasswordModal({ onClose }) {
  const [form, setForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.currentPassword) errs.currentPassword = 'Current password is required';
    if (!form.newPassword) errs.newPassword = 'New password is required';
    else if (form.newPassword.length < 6) errs.newPassword = 'Must be at least 6 characters';
    if (!form.confirmPassword) errs.confirmPassword = 'Please confirm your new password';
    else if (form.newPassword !== form.confirmPassword)
      errs.confirmPassword = 'Passwords do not match';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setIsSaving(true);
    const result = await changePassword(form);
    setIsSaving(false);

    if (result.success) {
      onClose();
    } else if (result.message?.toLowerCase().includes('current')) {
      setErrors({ currentPassword: result.message });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-[bounce-in_0.3s_ease_forwards]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-(--color-border-light)">
          <h2 className="text-xl font-bold font-cursive">Change Password</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 text-(--color-subtext-light) transition-colors"
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4">
          <PasswordField
            label="Current Password"
            name="currentPassword"
            value={form.currentPassword}
            onChange={handleChange}
            error={errors.currentPassword}
          />
          <PasswordField
            label="New Password"
            name="newPassword"
            value={form.newPassword}
            onChange={handleChange}
            error={errors.newPassword}
          />
          <PasswordField
            label="Confirm New Password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />

          {/* Password strength hint */}
          {form.newPassword.length > 0 && (
            <div className="flex gap-1 mt-1">
              {[1,2,3,4].map((lvl) => (
                <div
                  key={lvl}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    form.newPassword.length >= lvl * 3
                      ? lvl <= 1 ? 'bg-red-400'
                        : lvl <= 2 ? 'bg-yellow-400'
                        : lvl <= 3 ? 'bg-blue-400'
                        : 'bg-green-500'
                      : 'bg-gray-200'
                  }`}
                />
              ))}
              <span className="text-xs text-(--color-subtext-light) ml-1">
                {form.newPassword.length < 4 ? 'Weak' : form.newPassword.length < 7 ? 'Fair' : form.newPassword.length < 10 ? 'Good' : 'Strong'}
              </span>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg border border-(--color-border-light) text-sm font-semibold text-(--color-subtext-light) hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 py-2.5 rounded-lg bg-(--color-primary) text-white text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {isSaving ? 'Updating...' : 'Update Password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}