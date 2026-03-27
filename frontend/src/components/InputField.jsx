export default function InputField({ label, type, placeholder, value, onChange, error, autoComplete = "off", name }) {
    return (
        <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-1 tracking-wide">{label}</label>
            <input
                type={type}
                name={name}
                autoComplete={autoComplete}
                className={`w-full px-4 py-3 rounded-xl bg-slate-900/50 border ${error ? 'border-red-500' : 'border-white/10'} focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-white outline-none transition-all placeholder:text-gray-600`}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />
            {error && <p className="text-red-500 text-[10px] mt-1 font-bold uppercase tracking-widest">{error}</p>}
        </div>
    );
}
