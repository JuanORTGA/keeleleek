import React from 'react';

export const Input = ({
  label,
  type = 'text',
  id,
  error,
  placeholder = '',
  className = '',
  value,
  onChange,
  required = false,
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full text-left ${className}`}>
      {label && (
        <label htmlFor={id} className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold block mb-0.5">
          {label} {required && <span className="text-[#0072CE] font-bold">*</span>}
        </label>
      )}
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className={`w-full px-5 py-3 bg-slate-50 border border-slate-200/80 rounded-full font-mono text-xs text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[#0072CE]/15 focus:border-[#0072CE] focus:bg-white hover:bg-slate-50/50 transition-all ${
          error ? 'border-red-500/60 focus:border-red-500 focus:ring-red-500/20' : ''
        }`}
        {...props}
      />
      {error && (
        <span className="font-mono text-[10px] text-red-500 mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
