import React from 'react';
import { AlertTriangle, RefreshCw, Home, Copy, Check } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      copied: false,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error('[Keeleleek ErrorBoundary]:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleHome = () => {
    window.location.href = '/';
  };

  handleCopy = () => {
    const errorDetails = `Error: ${this.state.error?.toString()}\n\nStack:\n${this.state.error?.stack || ''}\n\nComponent Stack:\n${this.state.errorInfo?.componentStack || ''}`;
    navigator.clipboard?.writeText(errorDetails).then(() => {
      this.setState({ copied: true });
      setTimeout(() => this.setState({ copied: false }), 2000);
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans select-none">
          <div className="max-w-xl w-full bg-white border border-slate-200 rounded-3xl p-8 shadow-xl text-left space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
                <AlertTriangle size={28} strokeWidth={2} />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">
                  Diagnóstico del Sistema
                </span>
                <h1 className="text-xl font-extrabold text-[#002848] tracking-tight">
                  Se ha producido una excepción en pantalla
                </h1>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              El escudo protector de Keeleleek evitó que la aplicación se apagara en blanco. Puedes intentar recargar la página o volver a la pantalla de inicio.
            </p>

            <div className="bg-slate-900 text-slate-100 rounded-2xl p-4 font-mono text-xs overflow-x-auto max-h-48 border border-slate-800">
              <p className="text-rose-400 font-bold mb-1">
                {this.state.error?.name}: {this.state.error?.message}
              </p>
              {this.state.error?.stack && (
                <pre className="text-[11px] text-slate-400 whitespace-pre-wrap leading-tight mt-2">
                  {this.state.error.stack.split('\n').slice(0, 6).join('\n')}
                </pre>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="px-5 py-2.5 rounded-full bg-[#0072CE] hover:bg-[#0058A3] text-white text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm active:scale-98"
              >
                <RefreshCw size={14} />
                <span>Recargar Aplicación</span>
              </button>

              <button
                type="button"
                onClick={this.handleHome}
                className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer active:scale-98"
              >
                <Home size={14} />
                <span>Ir al Inicio</span>
              </button>

              <button
                type="button"
                onClick={this.handleCopy}
                className="ml-auto px-3.5 py-2.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
                title="Copiar detalles técnicos al portapapeles"
              >
                {this.state.copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                <span>{this.state.copied ? '¡Copiado!' : 'Copiar Diagnóstico'}</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

