// The dark band at the top of every page except the home page
export default function PageHeader({ title, children }) {
  return (
    <header className="bg-ink text-white">
      <div className="wrap py-12 lg:py-16">
        <h1>{title}</h1>
        {children && <p className="mt-3 max-w-2xl text-lg text-white/80">{children}</p>}
      </div>
    </header>
  );
}
