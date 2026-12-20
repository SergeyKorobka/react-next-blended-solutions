import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MeetupForm } from "@/components/MeetupForm/MeetupForm";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import { getMeetupById } from "@/services/meetups";
import { getCategories } from "@/services/categories";

export const metadata: Metadata = {
  title: "Редагування мітапу",
};

export default function EditMeetupPage({
  params,
}: PageProps<"/meetups/[id]/edit">) {
  return (
    <Suspense
      fallback={<MessagePanel text="Завантажуємо форму…" role="status" />}
    >
      <EditMeetupContent params={params} />
    </Suspense>
  );
}

type EditMeetupContentProps = Pick<PageProps<"/meetups/[id]/edit">, "params">;

async function EditMeetupContent({ params }: EditMeetupContentProps) {
  const { id } = await params;
  const [meetup, categories] = await Promise.all([
    getMeetupById(id),
    getCategories(),
  ]);

  if (!meetup || !meetup.isOwn) {
    notFound();
  }

  return (
    <MeetupForm
      title="Редагування мітапу"
      categories={categories}
      meetup={meetup}
    />
  );
}
