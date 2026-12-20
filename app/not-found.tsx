import Link from "next/link";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

export default function NotFound() {
  return (
    <MessagePanel
      title="404 — сторінку не знайдено"
      text="Можливо, посилання застаріло."
    >
      <Link href="/" className="button">
        На головну
      </Link>
    </MessagePanel>
  );
}
