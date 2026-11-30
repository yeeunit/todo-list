"use client";

import Button from "@/components/Button";
import TodoImage from "@/components/TodoImage";
import TodoTitle from "@/components/TodoTitle";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const API_URL = "https://assignment-todolist-api.vercel.app/api/ye-todo-2026";

// 할 일 상세정보 편집
export default function TodoEditForm({ itemId }: { itemId: string }) {
  const [name, setName] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);
  const [memo, setMemo] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [savedImageUrl, setSavedImageUrl] = useState<string | null>(null);

  const router = useRouter();

  useEffect(() => {
    // 할 일 상세페이지 조회
    async function getItem() {
      const response = await fetch(`${API_URL}/items/${itemId}`);

      if (!response.ok) {
        throw new Error(`상세 조회 실패: ${response.status}`);
      }

      const item = await response.json();

      setName(item.name);
      setIsCompleted(item.isCompleted);
      setMemo(item.memo ?? "");
      setSavedImageUrl(item.imageUrl ?? null);
    }

    getItem().catch(console.error);
  }, [itemId]);

  // 할 일(title, check, memo, image) 수정하기
  async function handleEdit() {
    let uploadedImageUrl: string | undefined;

    // 이미지 업로드
    if (imageFile) {
      const formData = new FormData();
      formData.append("image", imageFile);

      const uploadResponse = await fetch(`${API_URL}/images/upload`, {
        method: "POST",
        body: formData,
      });

      if (!uploadResponse.ok) {
        throw new Error("이미지 업로드 실패");
      }

      const uploadResult = await uploadResponse.json();
      uploadedImageUrl = uploadResult.url;
    }
    try {
      const response = await fetch(`${API_URL}/items/${itemId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          memo,
          isCompleted,
          imageUrl: uploadedImageUrl,
        }),
      });

      if (!response.ok) {
        throw new Error("수정 실패");
      }
      router.replace("/");
    } catch (error) {
      console.error(error);
      alert("수정 실패");
    }
  }

  // 할 일 삭제하기
  async function handleDelete() {
    const confirmed = window.confirm("정말 삭제하시겠어요?");
    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/items/${itemId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("삭제 실패");
      }
      router.replace("/");
    } catch (error) {
      console.error(error);
      alert("삭제 실패");
    }
  }

  return (
    <>
      <TodoTitle
        name={name}
        setName={setName}
        isCompleted={isCompleted}
        setIsCompleted={setIsCompleted}
      />
      <div className="mt-6 flex flex-col gap-6 lg:flex-row">
        {/* 삽입 이미지 */}
        <TodoImage setImageFile={setImageFile} savedImageUrl={savedImageUrl} />

        {/* 메모장 */}
        <div className="flex flex-col min-w-0 lg:flex-1 h-[311px] flex-col rounded-3xl bg-[url('/images/memo.svg')] bg-cover bg-center bg-no-repeat p-6">
          <h2 className="text-center font-bold text-amber-800">Memo</h2>
          <textarea
            aria-label="메모"
            className="text-center pt-[100px] box-border min-h-0 flex-1 resize-none overflow-y-auto bg-transparent focus:outline-none focus-visible:outline-solid focus-visible:outline-2 rounded-[4px]"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
          />
        </div>
      </div>
      <div className="mt-6 flex justify-center gap-4 lg:justify-end">
        <Button btnType="edit" onClick={handleEdit} />
        <Button btnType="delete" onClick={handleDelete} />
      </div>
    </>
  );
}
