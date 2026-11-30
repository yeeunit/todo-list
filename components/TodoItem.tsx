"use client";
import Image from "next/image";
import Link from "next/link";

// 목록에서 할 일 제목, 완료 여부 표시, 완료 상태 변경 및 상세페이지 이동
export default function TodoItem({
  id,
  title,
  isCompleted = false,
  onToggle,
}: {
  id: number;
  title: string;
  isCompleted?: boolean;
  onToggle?: () => void;
}) {
  return (
    <li
      className={`flex h-[50px] items-center gap-4 rounded-[27px] border-2 border-slate-900 px-3 ${
        isCompleted ? "bg-violet-100" : "bg-white"
      }`}
    >
      <button
        type="button"
        className="cursor-pointer"
        aria-label={isCompleted ? "완료 취소" : "완료"}
        onClick={onToggle}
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
      <Link href={`/items/${id}`} className={isCompleted ? "line-through" : ""}>
        {title}
      </Link>
    </li>
  );
}
