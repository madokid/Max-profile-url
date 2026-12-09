import {
  Check,
  Download,
  Eye,
  EyeOff,
  FolderArchive,
  Lock,
  LogOut,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';

interface AdminStatus {
  configured: boolean;
  claimed: boolean;
}

interface ManifestFile {
  path: string;
  size: number;
}

interface ArchiveManifest {
  archiveName: string;
  folderName: string;
  fileCount: number;
  totalBytes: number;
  files: ManifestFile[];
}

interface AdminModalProps {
  isOpen: boolean;
  authToken: string | null;
  onAuthenticated: (token: string) => void;
  onLogout: () => void;
  onClose: () => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function AdminModal({
  isOpen,
  authToken,
  onAuthenticated,
  onLogout,
  onClose,
}: AdminModalProps) {
  const [status, setStatus] = useState<AdminStatus | null>(null);
  const [statusLoading, setStatusLoading] = useState(false);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [manifest, setManifest] = useState<ArchiveManifest | null>(null);
  const [manifestLoading, setManifestLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);

    if (!authToken) {
      let cancelled = false;
      setStatusLoading(true);
      fetch('/api/admin/status', { cache: 'no-store' })
        .then(async (res) => {
          if (!res.ok) throw new Error('Unable to verify admin setup status.');
          return (await res.json()) as AdminStatus;
        })
        .then((data) => {
          if (!cancelled) setStatus(data);
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setError(err instanceof Error ? err.message : 'Unable to reach server.');
          }
        })
        .finally(() => {
          if (!cancelled) setStatusLoading(false);
        });
      return () => {
        cancelled = true;
      };
    }

    let cancelled = false;
    setManifestLoading(true);
    fetch('/api/admin/manifest', {
      headers: { Authorization: `Bearer ${authToken}` },
      cache: 'no-store',
    })
      .then(async (res) => {
        if (res.status === 401) {
          onLogout();
          throw new Error('Your admin session expired. Please sign in again.');
        }
        if (!res.ok) throw new Error('Unable to load ZIP folder manifest.');
        return (await res.json()) as ArchiveManifest;
      })
      .then((data) => {
        if (!cancelled) setManifest(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load archive details.');
        }
      })
      .finally(() => {
        if (!cancelled) setManifestLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, authToken, onLogout]);

  if (!isOpen) return null;

  const isFirstRunSetup = Boolean(status && !status.configured && !status.claimed);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isFirstRunSetup) {
      if (password.length < 8) {
        setError('Password must be at least 8 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    setSubmitting(true);
    try {
      const endpoint = isFirstRunSetup ? '/api/admin/setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const payload = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !payload.token) {
        setError(payload.error || 'Authentication failed.');
        return;
      }

      setPassword('');
      setConfirmPassword('');
      onAuthenticated(payload.token);
    } catch {
      setError('Network error while contacting authentication server.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadZip = async () => {
    if (!authToken) return;
    setError(null);
    setDownloadSuccess(false);
    setDownloading(true);

    try {
      const res = await fetch('/api/admin/download-zip', {
        headers: { Authorization: `Bearer ${authToken}` },
        cache: 'no-store',
      });

      if (res.status === 401) {
        onLogout();
        setError('Your admin session expired. Please sign in again.');
        return;
      }

      if (!res.ok) {
        throw new Error('Failed to generate ZIP folder.');
      }

      const blob = await res.blob();
      const downloadUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = downloadUrl;
      anchor.download = manifest?.archiveName || 'adoki-maxwell-portfolio.zip';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(downloadUrl);
      setDownloadSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to download ZIP archive.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/75 backdrop-blur-sm no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-zinc-200 text-zinc-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-zinc-950">
            <Lock className="w-4 h-4 text-[#2563EB]" />
            <span id="admin-modal-title">
              {authToken ? 'Admin Archive Vault' : isFirstRunSetup ? 'Initialize Admin Access' : 'Admin Login'}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin panel"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 text-zinc-500 hover:text-zinc-950 hover:border-zinc-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {error && (
            <div
              role="alert"
              className="px-4 py-3 rounded-lg border border-red-200 bg-red-50 text-xs font-medium text-red-800"
            >
              {error}
            </div>
          )}

          {!authToken ? (
            statusLoading ? (
              <div className="py-8 text-center text-sm text-zinc-500">
                Checking admin authentication status...
              </div>
            ) : (
              <form onSubmit={handleAuthSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-bold text-zinc-950">
                    {isFirstRunSetup ? 'Set your admin password' : 'Sign in to access portfolio ZIP'}
                  </h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {isFirstRunSetup
                      ? 'No ADMIN_PASSCODE environment secret is set yet. Create an admin password below to lock this vault and download the portfolio ZIP folder.'
                      : 'Enter your administrator password to unlock and download the packaged portfolio ZIP folder.'}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="admin-password" className="block text-xs font-semibold text-zinc-700">
                    {isFirstRunSetup ? 'New Admin Password (min 8 characters)' : 'Admin Password'}
                  </label>
                  <div className="relative">
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={isFirstRunSetup ? 8 : 1}
                      autoComplete={isFirstRunSetup ? 'new-password' : 'current-password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full px-3.5 py-2.5 pr-11 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-zinc-500 hover:text-zinc-900"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {isFirstRunSetup && (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="admin-confirm-password"
                      className="block text-xs font-semibold text-zinc-700"
                    >
                      Confirm Admin Password
                    </label>
                    <input
                      id="admin-confirm-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                    />
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-white bg-zinc-950 hover:bg-[#2563EB] disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    {submitting
                      ? 'Verifying...'
                      : isFirstRunSetup
                        ? 'Save Password & Unlock'
                        : 'Sign In'}
                  </button>
                </div>
              </form>
            )
          ) : (
            <div className="space-y-6">
              {/* ZIP Folder Card */}
              <div className="p-5 rounded-xl bg-[#FAFAFA] border border-zinc-200 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                      <FolderArchive className="w-5 h-5 text-[#2563EB]" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-base font-bold text-zinc-950">
                        {manifest?.archiveName || 'adoki-maxwell-portfolio.zip'}
                      </h3>
                      <p className="text-xs text-zinc-500">
                        {manifestLoading
                          ? 'Inspecting folder contents...'
                          : manifest
                            ? `${manifest.fileCount} files · ${formatBytes(manifest.totalBytes)} uncompressed`
                            : 'Complete portfolio source, generated visuals & CV document'}
                      </p>
                    </div>
                  </div>
                </div>

                {manifest && manifest.files.length > 0 && (
                  <div className="border-t border-zinc-200 pt-3">
                    <div className="text-xs font-semibold text-zinc-700 mb-2">
                      Folder contents ({manifest.folderName}/)
                    </div>
                    <div className="max-h-44 overflow-y-auto rounded-lg border border-zinc-200 bg-white divide-y divide-zinc-100">
                      {manifest.files.map((file) => (
                        <div
                          key={file.path}
                          className="px-3 py-2 flex items-center justify-between gap-4 text-xs"
                        >
                          <span className="font-mono-tabular text-zinc-700 truncate">
                            {file.path}
                          </span>
                          <span className="font-mono-tabular text-zinc-400 shrink-0">
                            {formatBytes(file.size)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleDownloadZip}
                    disabled={downloading}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-blue-700 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>{downloading ? 'Packaging ZIP...' : 'Download ZIP Folder'}</span>
                  </button>

                  {downloadSuccess && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB]">
                      <Check className="w-4 h-4" />
                      <span>ZIP download started</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-zinc-200">
                <span className="text-xs text-zinc-500">Authenticated Admin Session</span>
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-700 hover:text-zinc-950 border border-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
