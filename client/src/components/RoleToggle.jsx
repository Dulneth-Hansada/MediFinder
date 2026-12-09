/** Segmented control from the Register screen ("Role toggle"). */
export default function RoleToggle({ name, value, options, onChange, legend }) {
  return (
    <fieldset className="m-0 flex min-w-0 gap-[3px] rounded-lg border border-line bg-canvas p-[3px]">
      <legend className="sr-only">{legend}</legend>
      {options.map((option) => (
        <label key={option.value} className="relative flex-1">
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="peer sr-only"
          />
          <span className="flex cursor-pointer items-center justify-center rounded-md border border-transparent px-3 py-2 text-label text-muted hover:text-ink peer-checked:border-line peer-checked:bg-surface peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-brand">
            {option.label}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
