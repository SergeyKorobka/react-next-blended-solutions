import Link from "next/link";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

export default function MeetupNotFound() {
  return (
    <MessagePanel
      title="Мітап не знайдено"
      text="Можливо, його видалили або посилання неправильне."
    >
      <Link href="/meetups" className="button">
        До афіші
      </Link>
    </MessagePanel>
  );
}
