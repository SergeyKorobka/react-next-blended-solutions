import { Suspense } from "react";
import { MeetupForm } from "@/components/MeetupForm/MeetupForm";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import { getCategories } from "@/services/categories";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Новий мітап",
};

export default function NewMeetupPage() {
  return (
    <Suspense
      fallback={<MessagePanel text="Завантажуємо форму…" role="status" />}
    >
      <NewMeetupContent />
    </Suspense>
  );
}

async function NewMeetupContent() {
  const categories = await getCategories();

  return <MeetupForm title="Новий мітап" categories={categories} />;
}
