export default function ToggleSwitch({ enabled, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      onClick={() => onChange(!enabled)}
      className={`
        relative h-6 w-11 rounded-full
        transition-colors duration-200
        ${enabled ? "bg-green-normal" : "bg-blue-light-active"}
      `}
    >
      <span
        className={`
          absolute left-1 top-1 h-4 w-4
          rounded-full bg-white
          transition-transform duration-200
          ${enabled ? "translate-x-5" : "translate-x-0"}
        `}
      />
    </button>
  );
}
