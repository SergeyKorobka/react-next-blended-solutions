import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MeetupDetails } from "@/components/MeetupDetails/MeetupDetails";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import { getMeetupById } from "@/services/meetups";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: PageProps<"/meetups/[id]">): Promise<Metadata> {
  const { id } = await params;
  const meetup = await getMeetupById(id);

  if (!meetup) {
    return { title: "Мітап не знайдено" };
  }

  return {
    title: meetup.title,
    description: meetup.description,
    openGraph: {
      title: meetup.title,
      description: meetup.description,
      images: [{ url: meetup.coverImage, width: 1200, height: 630 }],
    },
  };
}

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
