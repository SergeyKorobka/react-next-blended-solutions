import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MeetupDetails } from "@/components/MeetupDetails/MeetupDetails";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import { getMeetupById } from "@/services/meetups";

export default function MeetupPage({ params }: PageProps<"/meetups/[id]">) {
  return (
    <Suspense
      fallback={<MessagePanel text="Завантажуємо мітап…" role="status" />}
    >
      <MeetupContent params={params} />
    </Suspense>
  );
}

type MeetupContentProps = Pick<PageProps<"/meetups/[id]">, "params">;

async function MeetupContent({ params }: MeetupContentProps) {
  const { id } = await params;
  const meetup = await getMeetupById(id);

  if (!meetup) {
    notFound();
  }

  return <MeetupDetails meetup={meetup} />;
}
