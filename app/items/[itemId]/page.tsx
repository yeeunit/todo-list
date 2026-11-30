import TodoEditForm from "@/components/TodoEditForm";

export default async function ItemPage({
  params,
}: {
  params: Promise<{ itemId: string }>;
}) {
  const { itemId } = await params;

  return (
    <main className="mx-auto w-full max-w-[1200px] px-6 py-6">
      <div className="mx-auto w-full max-w-[996px]">
        <TodoEditForm itemId={itemId} />
      </div>
    </main>
  );
}
