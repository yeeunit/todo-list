export default function Input({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <input
      type="text"
      placeholder="할 일을 입력해주세요"
      aria-label="할 일"
      className="flex-1 min-w-0 h-[52.5px] w-full rounded-3xl border-2 border-slate-900 bg-slate-100 px-6 text-base font-normal leading-none placeholder:text-slate-500 shadow-[4px_3.5px_0_0_var(--color-slate-900)]"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
