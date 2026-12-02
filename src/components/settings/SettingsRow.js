export default function SettingsRow({ icon: Icon, title, children }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border py-5 text-foreground">
      <div className="flex items-center gap-3">
        <Icon size={22} strokeWidth={1.5} />

        <span className="text-base font-medium">{title}</span>
      </div>

      {children}
    </div>
  );
}
