"use client";

import { useState } from "react";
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
      {isDeleting ? "Видаляємо…" : "Видалити мітап"}
    </button>
  );
}
