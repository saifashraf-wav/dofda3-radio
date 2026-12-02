export default function GenreCard({ name, icon: Icon, isSelected, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={`
        flex min-h-24 flex-col items-center
        justify-center gap-3 rounded-xl
        px-5 py-4 transition-colors
       ${
         isSelected
           ? "bg-green-normal text-white"
           : "bg-surface text-foreground hover:bg-active"
       }
      `}
    >
      <Icon size={28} strokeWidth={1.5} />

      <span className="text-sm font-medium">{name}</span>
    </button>
  );
}
