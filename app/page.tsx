"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import Input from "@/components/Input";
import TodoItem from "../components/TodoItem";

const API_URL = "https://assignment-todolist-api.vercel.app/api/ye-todo-2026";

const initialItems: {
  id: number;
  title: string;
  isCompleted: boolean;
}[] = [];

export default function Home() {
  const [items, setItems] = useState(initialItems);
  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    // Todo List 조회
    async function getItems() {
      const response = await fetch(`${API_URL}/items`);
      // console.log("response=", response);

      if (!response.ok) {
        console.error("목록 조회 실패:", response.status);
        return;
      }

      const data = await response.json();

      setItems(
        data.map(
          (item: { id: number; name: string; isCompleted: boolean }) => ({
            id: item.id,
            title: item.name,
            isCompleted: item.isCompleted,
          }),
        ),
      );
    }

    getItems().catch(console.error);
  }, []);

  // 할 일 완료 여부 체크
  async function toggleItem(id: number) {
    const item = items.find((item) => item.id === id);

    if (!item) return;

    const newIsCompleted = !item.isCompleted;

    try {
      const response = await fetch(`${API_URL}/items/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          isCompleted: newIsCompleted,
        }),
      });

      // console.log("response=", response);

      if (!response.ok) {
        throw new Error(`완료 상태 수정 실패: ${response.status}`);
      }

      setItems((prevItems) =>
        prevItems.map((item) =>
          item.id === id ? { ...item, isCompleted: newIsCompleted } : item,
        ),
      );
    } catch (error) {
      console.error(error);
      alert("완료 상태를 변경하지 못했어요.");
    }
  }

  // 할 일 추가하기
  async function addItem() {
    const title = newTitle.trim();

    if (title === "") return;

    try {
      const response = await fetch(`${API_URL}/items`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: title }),
      });

      if (!response.ok) {
        throw new Error(`할 일 추가 실패: ${response.status}`);
      }

      const item = await response.json();

      setItems((prevItems) => [
        ...prevItems,
        {
          id: item.id,
          title: item.name,
          isCompleted: item.isCompleted,
        },
      ]);

      setNewTitle("");
    } catch (error) {
      console.error(error);
      alert("할 일을 추가하지 못했어요.");
    }
  }

  const todoItems = items.filter((item) => !item.isCompleted);
  const doneItems = items.filter((item) => item.isCompleted);

  return (
    <main className="mx-auto w-full max-w-[1200px] p-6">
      {/* 상단 할일 입력창 */}
      <div className="flex items-center gap-4 ">
        <form
          className="flex flex-1 min-w-0 gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            addItem();
          }}
        >
          <Input value={newTitle} onChange={setNewTitle} />
        </form>
        <Button
          btnType="add"
          onClick={addItem}
          active={newTitle.trim() !== ""}
        />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Todo List */}
        <section className="flex-1">
          <h2>
            <Image src="/images/todo.svg" alt="TO DO" width={101} height={36} />
          </h2>
          <ul className="mt-4 space-y-4">
            {todoItems.map((item) => (
              <TodoItem
                key={item.id}
                id={item.id}
                title={item.title}
                isCompleted={item.isCompleted}
                onToggle={() => toggleItem(item.id)}
              />
            ))}
          </ul>
          {todoItems.length === 0 && (
            <div className="mt-10 flex flex-col items-center gap-4">
              <div className="h-[120px] w-[120px] min-[744px]:h-[240px] min-[744px]:w-[240px]">
                <Image
                  className="w-[240px] h-[240px] h-auto w-fullobject-contain"
                  src="/images/Type=Todo, Size=Large.svg"
                  alt="할 일이 없어요. TODO를 새롭게 추가해주세요!"
                  width={240}
                  height={240}
                />
              </div>
              <p className="text-center font-bold text-slate-400">
                할 일이 없어요.
                <br />
                TODO를 새롭게 추가해주세요!
              </p>
            </div>
          )}
        </section>

        {/* Done List */}
        <section className="flex-1">
          <h2>
            <Image src="/images/done.svg" alt="DONE" width={101} height={36} />
          </h2>
          <ul className="mt-4 space-y-4">
            {doneItems.map((item) => (
              <TodoItem
                key={item.id}
                id={item.id}
                title={item.title}
                isCompleted={item.isCompleted}
                onToggle={() => toggleItem(item.id)}
              />
            ))}
          </ul>
          {doneItems.length === 0 && (
            <div className="mt-10 flex flex-col items-center gap-4">
              <div className="h-[120px] w-[120px] min-[744px]:h-[240px] min-[744px]:w-[240px]">
                <Image
                  src="/images/Type=Done, Size=Large.svg"
                  alt="아직 다 한 일이 없어요. 해야 할 일을 체크해보세요!"
                  width={240}
                  height={220}
                  className="w-[220px] h-[240px] h-auto w-full object-contain"
                />
              </div>
              <p className="text-center font-bold  text-slate-400">
                아직 다 한 일이 없어요.
                <br />
                해야 할 일을 체크해보세요!
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
