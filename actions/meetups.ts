"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createMeetup, deleteMeetup } from "@/services/meetups";
import { meetupSchema } from "@/schemas/meetups";
import type { Meetup } from "@/types/meetup";

export async function createMeetupAction(values: unknown) {
  const result = meetupSchema.safeParse(values);

  if (!result.success) {
    return { error: "Перевірте поля форми і спробуйте ще раз." };
  }

  let meetup: Meetup;

  try {
    meetup = await createMeetup(result.data);
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Щось пішло не так",
    };
  }

  revalidatePath("/meetups");
  redirect(`/meetups/${meetup.id}`);
}

export async function deleteMeetupAction(id: string) {
  await deleteMeetup(id);
  revalidatePath("/meetups");
  redirect("/meetups");
}
