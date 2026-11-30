"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

// 이미지 삽입
export default function TodoImage({
  setImageFile,
  savedImageUrl,
}: {
  setImageFile: (file: File | null) => void;
  savedImageUrl: string | null;
}) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const displayImageUrl = imageUrl ?? savedImageUrl;

  useEffect(() => {
    return () => {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [imageUrl]);

  return (
    <div className="w-full lg:w-96 lg:shrink-0 relative flex h-[311px] items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-slate-100">
      {displayImageUrl ? (
        <Image
          src={displayImageUrl}
          alt="선택한 이미지 미리보기"
          fill
          unoptimized
          className="rounded-3xl object-cover"
        />
      ) : (
        <Image src="/images/img.svg" alt="" width={64} height={64} />
      )}

      <label className="absolute bottom-4 right-4 flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-slate-200">
        <Image
          src="/icons/Property 1=Variant2.svg"
          alt=""
          width={24}
          height={24}
        />
        <input
          type="file"
          accept="image/*"
          aria-label="이미지 추가"
          className="absolute inset-0 cursor-pointer opacity-0"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";

            if (!file) return;

            const fileName = file.name.replace(/\.[^.]+$/, "");

            if (!/^[a-zA-Z]+$/.test(fileName)) {
              alert("이미지 파일 이름은 영어로만 입력해 주세요.");
              return;
            }

            if (file.size > 5 * 1024 * 1024) {
              alert("5MB 이하의 이미지를 선택해 주세요.");
              return;
            }

            setImageFile(file);
            setImageUrl(URL.createObjectURL(file));
          }}
        />
      </label>
    </div>
  );
}
