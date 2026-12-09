import React from 'react';
import { RotateCcw, ShieldAlert } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Terjadi kesalahan saat menghubungkan akun.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0b1120] text-slate-100 flex items-center justify-center p-6">
          <div className="bg-slate-900 border border-red-500/40 rounded-xl max-w-md w-full p-7 space-y-5">
            <div className="flex items-center gap-2.5 text-red-400">
              <ShieldAlert className="w-6 h-6" />
              <span className="text-sm font-semibold">Gangguan Koneksi Akun</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Aplikasi mengalami kendala saat memuat atau menyimpan data akun Anda. Silakan muat ulang halaman dan masuk kembali.
            </p>
            <div className="text-xs font-mono text-slate-400 bg-slate-950 border border-slate-800 rounded-lg p-3 break-words max-h-28 overflow-auto">
              {this.state.message}
            </div>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Muat Ulang Aplikasi</span>
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
