interface CheckboxProps {
  checked: boolean;
  indeterminate?: boolean;
  onChange: () => void;
}

export function Checkbox({ checked, indeterminate = false, onChange }: CheckboxProps) {
  const isActive = checked || indeterminate;

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : checked}
      onClick={onChange}
      className={`w-[22px] h-[22px] rounded-[4px] border shrink-0 transition-colors ${
        isActive
          ? 'bg-[#3c538e] border-[#3c538e]'
          : 'bg-white border-[#b2b3b9] hover:border-[#3c538e]'
      }`}
    />
  );
}
