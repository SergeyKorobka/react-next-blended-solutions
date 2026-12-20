"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteMeetupAction } from "@/actions/meetups";

type DeleteButtonProps = {
  meetupId: string;
};

export function DeleteButton({ meetupId }: DeleteButtonProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleClick = async () => {
    setIsDeleting(true);
    await deleteMeetupAction(meetupId);
  };

  return (
    <button
      className="button buttonDanger"
      type="button"
      disabled={isDeleting}
      onClick={handleClick}
    >
      <Trash2 size={18} aria-hidden />
      {isDeleting ? "Видаляємо…" : "Видалити мітап"}
    </button>
  );
}
