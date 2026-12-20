"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createMeetup, deleteMeetup, updateMeetup } from "@/services/meetups";
import { meetupSchema, toMeetupPayload } from "@/schemas/meetups";

export async function createMeetupAction(values: unknown) {
  const result = meetupSchema.safeParse(values);

  if (!result.success) {
    return { error: "Перевірте поля форми і спробуйте ще раз." };
  }

  let meetupId: string;

  try {
    const meetup = await createMeetup(toMeetupPayload(result.data));
    meetupId = meetup.id;
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : "Щось пішло не так. Спробуйте ще раз.",
    };
  }

  revalidatePath("/meetups");
  revalidatePath("/my");
  redirect(`/meetups/${meetupId}`);
}

export async function deleteMeetupAction(id: string) {
  await deleteMeetup(id);
  revalidatePath("/meetups");
  revalidatePath("/my");
  revalidatePath(`/meetups/${id}`);
  redirect("/my");
}

export async function updateMeetupAction(id: string, values: unknown) {
  const result = meetupSchema.safeParse(values);

  if (!result.success) {
    return { error: "Перевірте поля форми і спробуйте ще раз." };
  }

  try {
    await updateMeetup(id, toMeetupPayload(result.data));
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : "Щось пішло не так. Спробуйте ще раз.",
    };
  }

  revalidatePath("/meetups");
  revalidatePath("/my");
  revalidatePath(`/meetups/${id}`);
  redirect(`/meetups/${id}`);
}
