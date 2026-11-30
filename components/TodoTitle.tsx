"use client";
import Image from "next/image";

// 할일 제목, 완료 여부
export default function TodoTitle({
  name,
  setName,
  isCompleted,
  setIsCompleted,
}: {
  name: string;
  setName: (value: string) => void;
  isCompleted: boolean;
  setIsCompleted: (value: boolean) => void;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-4 rounded-3xl border-2 border-slate-900 px-4 py-3 ${
        isCompleted ? "bg-violet-100" : "bg-white"
      }`}
    >
      <button
        type="button"
        aria-label="완료 상태 변경"
        className="shrink-0 cursor-pointer"
        onClick={() => setIsCompleted(!isCompleted)}
        aria-pressed={isCompleted}
      >
        <Image
          src={
            isCompleted
              ? "/icons/Property 1=Frame 2610233.svg"
              : "/icons/Property 1=Default.svg"
          }
          alt=""
          width={32}
          height={32}
        />
      </button>
      <input
        className="field-sizing-content min-w-0 max-w-full text-center font-bold underline"
        type="text"
        aria-label="할 일 제목"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
}
