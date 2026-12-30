import { useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createMeetup } from "@/services/meetupsService";
import type { Category, Meetup } from "@/types/meetup";
import styles from "./CreateMeetupForm.module.css";

const meetupSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, { error: "Назва — від 5 до 100 символів" })
    .max(100, { error: "Назва — від 5 до 100 символів" }),
  description: z
    .string()
    .trim()
    .min(20, { error: "Опис — від 20 до 1000 символів" })
    .max(1000, { error: "Опис — від 20 до 1000 символів" }),
  category: z.enum(["frontend", "backend", "ai", "devops", "design"], {
    error: "Оберіть категорію",
  }),
  city: z
    .string()
    .trim()
    .min(2, { error: "Місто — від 2 до 50 символів" })
    .max(50, { error: "Місто — від 2 до 50 символів" }),
  date: z
    .string()
    .min(1, { error: "Оберіть дату" })
    .refine((date) => date >= new Date().toLocaleDateString("en-CA"), {
      error: "Дата не може бути в минулому",
    }),
});

type MeetupFormValues = z.infer<typeof meetupSchema>;

type CreateMeetupFormProps = {
  categories: Category[];
  onCreated: (meetup: Meetup) => void;
};

export function CreateMeetupForm({
  categories,
  onCreated,
}: CreateMeetupFormProps) {
  "use no memo";

  const fieldId = useId();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(meetupSchema),
    mode: "onTouched",
    defaultValues: { title: "", description: "", city: "", date: "" },
  });

  const handleFormSubmit = async (values: MeetupFormValues) => {
    try {
      const meetup = await createMeetup(values);
      onCreated(meetup);
    } catch (error) {
      setError("root", {
        message: error instanceof Error ? error.message : "Щось пішло не так",
      });
    }
  };

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
    >
      <h2 className={styles.title}>Новий мітап</h2>

      <div className="field">
        <label className="label" htmlFor={`${fieldId}-title`}>
          Назва
        </label>
        <input
          id={`${fieldId}-title`}
          className="input"
          type="text"
          {...register("title")}
        />
        {errors.title && <p className="fieldError">{errors.title.message}</p>}
      </div>

      <div className="field">
        <label className="label" htmlFor={`${fieldId}-description`}>
          Опис
        </label>
        <textarea
          id={`${fieldId}-description`}
          className="input"
          {...register("description")}
        />
        {errors.description && (
          <p className="fieldError">{errors.description.message}</p>
        )}
      </div>

      <div className="field">
        <label className="label" htmlFor={`${fieldId}-category`}>
          Категорія
        </label>
        <select
          id={`${fieldId}-category`}
          className="input"
          {...register("category")}
        >
          <option value="">Оберіть категорію</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="fieldError">{errors.category.message}</p>
        )}
      </div>

      <div className="field">
        <label className="label" htmlFor={`${fieldId}-city`}>
          Місто або «Онлайн»
        </label>
        <input
          id={`${fieldId}-city`}
          className="input"
          type="text"
          {...register("city")}
        />
        {errors.city && <p className="fieldError">{errors.city.message}</p>}
      </div>

      <div className="field">
        <label className="label" htmlFor={`${fieldId}-date`}>
          Дата
        </label>
        <input
          id={`${fieldId}-date`}
          className="input"
          type="date"
          {...register("date")}
        />
        {errors.date && <p className="fieldError">{errors.date.message}</p>}
      </div>

      {errors.root && <p className="formError">{errors.root.message}</p>}

      <button
        className="button buttonPrimary"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Створюємо…" : "Створити мітап"}
      </button>
    </form>
  );
}
