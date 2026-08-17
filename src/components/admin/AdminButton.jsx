const styles = {
  primary: 'bg-red text-white border-red hover:brightness-110',
  secondary: 'bg-black text-white border-zinc-500 hover:border-white',
  danger: 'bg-black text-red border-red hover:bg-red hover:text-white',
};

export default function AdminButton({ variant = 'secondary', className = '', type = 'button', ...props }) {
  return <button type={type} className={`inline-flex min-h-10 items-center justify-center border-2 px-4 py-2 font-mono text-xs font-black tracking-wider disabled:cursor-not-allowed disabled:opacity-40 ${styles[variant]} ${className}`} {...props} />;
}
