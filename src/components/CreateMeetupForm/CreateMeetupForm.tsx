import { useId } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createMeetup } from "@/services/meetupsService";
import type { Category, Meetup, NewMeetup } from "@/types/meetup";
import styles from "./CreateMeetupForm.module.css";

const CATEGORY_IDS = [
  "frontend",
  "backend",
  "ai",
  "devops",
  "design",
  "career",
] as const;

const meetupSchema = z
  .object({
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
    category: z.enum(CATEGORY_IDS, { error: "Оберіть категорію" }),
    format: z.enum(["online", "offline"]),
    city: z.string().trim(),
    address: z.string().trim(),
    link: z.string().trim(),
    date: z
      .string()
      .min(1, { error: "Оберіть дату" })
      .refine((date) => date >= new Date().toLocaleDateString("en-CA"), {
        error: "Дата не може бути в минулому",
      }),
    time: z.string().min(1, { error: "Оберіть час" }),
    durationMin: z.coerce
      .number()
      .int()
      .min(30, { error: "Тривалість — від 30 до 480 хвилин" })
      .max(480, { error: "Тривалість — від 30 до 480 хвилин" }),
    price: z.coerce
      .number()
      .int({ error: "Ціна — ціле число" })
      .min(0, { error: "Ціна — від 0 до 10000" })
      .max(10000, { error: "Ціна — від 0 до 10000" }),
    capacity: z.coerce
      .number()
      .int()
      .min(1, { error: "Кількість місць — від 1 до 1000" })
      .max(1000, { error: "Кількість місць — від 1 до 1000" }),
    speakerName: z.string().trim().min(2, { error: "Вкажіть імʼя спікера" }),
    speakerRole: z.string().trim().min(2, { error: "Вкажіть роль спікера" }),
  })
  .superRefine((values, ctx) => {
    if (values.format === "online") {
      if (!z.url({ protocol: /^https$/ }).safeParse(values.link).success) {
        ctx.addIssue({
          code: "custom",
          path: ["link"],
          message: "Вкажіть посилання на трансляцію",
        });
      }
      return;
    }

    if (values.city.length < 2) {
      ctx.addIssue({
        code: "custom",
        path: ["city"],
        message: "Вкажіть місто",
      });
    }

    if (values.address.length < 5) {
      ctx.addIssue({
        code: "custom",
        path: ["address"],
        message: "Вкажіть адресу",
      });
    }
  });

type MeetupFormValues = z.output<typeof meetupSchema>;

function toNewMeetup(values: MeetupFormValues): NewMeetup {
  const isOnline = values.format === "online";

  return {
    title: values.title,
    description: values.description,
    category: values.category,
    format: values.format,
    city: isOnline ? null : values.city,
    address: isOnline ? null : values.address,
    link: isOnline ? values.link : null,
    date: values.date,
    time: values.time,
    durationMin: values.durationMin,
    price: values.price,
    capacity: values.capacity,
    speaker: { name: values.speakerName, role: values.speakerRole },
    tags: [],
  };
}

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
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(meetupSchema),
    mode: "onTouched",
    defaultValues: {
      title: "",
      description: "",
      category: undefined,
      format: "offline",
      city: "",
      address: "",
      link: "",
      date: "",
      time: "19:00",
      durationMin: 90,
      price: 0,
      capacity: 50,
      speakerName: "",
      speakerRole: "",
    },
  });

  const format = useWatch({ control, name: "format" });

  const handleFormSubmit = handleSubmit(async (values) => {
    try {
      const meetup = await createMeetup(toNewMeetup(values));
      onCreated(meetup);
    } catch (error) {
      setError("root", {
        message: error instanceof Error ? error.message : "Щось пішло не так",
      });
    }
  });

  return (
    <form className={styles.form} onSubmit={handleFormSubmit} noValidate>
      <h2 className={styles.title}>Новий мітап</h2>

      <div className="field">
        <label className="label" htmlFor={`${fieldId}-title`}>
          Назва
        </label>
        <input
          id={`${fieldId}-title`}
          className="input"
          type="text"
          aria-invalid={Boolean(errors.title)}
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
          aria-invalid={Boolean(errors.description)}
          {...register("description")}
        />
        {errors.description && (
          <p className="fieldError">{errors.description.message}</p>
        )}
      </div>

      <div className={styles.row}>
        <div className="field">
          <label className="label" htmlFor={`${fieldId}-category`}>
            Категорія
          </label>
          <select
            id={`${fieldId}-category`}
            className="input"
            aria-invalid={Boolean(errors.category)}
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

        <fieldset className={styles.fieldset}>
          <legend className="label">Формат</legend>
          <div className={styles.radios}>
            <label className={styles.radio}>
              <input type="radio" value="offline" {...register("format")} />
              Офлайн
            </label>
            <label className={styles.radio}>
              <input type="radio" value="online" {...register("format")} />
              Онлайн
            </label>
          </div>
        </fieldset>
      </div>

      {format === "offline" ? (
        <div className={styles.row}>
          <div className="field">
            <label className="label" htmlFor={`${fieldId}-city`}>
              Місто
            </label>
            <input
              id={`${fieldId}-city`}
              className="input"
              type="text"
              aria-invalid={Boolean(errors.city)}
              {...register("city")}
            />
            {errors.city && <p className="fieldError">{errors.city.message}</p>}
          </div>
          <div className="field">
            <label className="label" htmlFor={`${fieldId}-address`}>
              Адреса
            </label>
            <input
              id={`${fieldId}-address`}
              className="input"
              type="text"
              aria-invalid={Boolean(errors.address)}
              {...register("address")}
            />
            {errors.address && (
              <p className="fieldError">{errors.address.message}</p>
            )}
          </div>
        </div>
      ) : (
        <div className="field">
          <label className="label" htmlFor={`${fieldId}-link`}>
            Посилання на трансляцію
          </label>
          <input
            id={`${fieldId}-link`}
            className="input"
            type="url"
            placeholder="https://"
            aria-invalid={Boolean(errors.link)}
            {...register("link")}
          />
          {errors.link && <p className="fieldError">{errors.link.message}</p>}
        </div>
      )}

      <div className={styles.row}>
        <div className="field">
          <label className="label" htmlFor={`${fieldId}-date`}>
            Дата
          </label>
          <input
            id={`${fieldId}-date`}
            className="input"
            type="date"
            aria-invalid={Boolean(errors.date)}
            {...register("date")}
          />
          {errors.date && <p className="fieldError">{errors.date.message}</p>}
        </div>
        <div className="field">
          <label className="label" htmlFor={`${fieldId}-time`}>
            Час
          </label>
          <input
            id={`${fieldId}-time`}
            className="input"
            type="time"
            aria-invalid={Boolean(errors.time)}
            {...register("time")}
          />
          {errors.time && <p className="fieldError">{errors.time.message}</p>}
        </div>
        <div className="field">
          <label className="label" htmlFor={`${fieldId}-duration`}>
            Тривалість, хв
          </label>
          <input
            id={`${fieldId}-duration`}
            className="input"
            type="number"
            aria-invalid={Boolean(errors.durationMin)}
            {...register("durationMin")}
          />
          {errors.durationMin && (
            <p className="fieldError">{errors.durationMin.message}</p>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className="field">
          <label className="label" htmlFor={`${fieldId}-price`}>
            Ціна, ₴ (0 — безкоштовно)
          </label>
          <input
            id={`${fieldId}-price`}
            className="input"
            type="number"
            aria-invalid={Boolean(errors.price)}
            {...register("price")}
          />
          {errors.price && <p className="fieldError">{errors.price.message}</p>}
        </div>
        <div className="field">
          <label className="label" htmlFor={`${fieldId}-capacity`}>
            Кількість місць
          </label>
          <input
            id={`${fieldId}-capacity`}
            className="input"
            type="number"
            aria-invalid={Boolean(errors.capacity)}
            {...register("capacity")}
          />
          {errors.capacity && (
            <p className="fieldError">{errors.capacity.message}</p>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className="field">
          <label className="label" htmlFor={`${fieldId}-speaker-name`}>
            Спікер
          </label>
          <input
            id={`${fieldId}-speaker-name`}
            className="input"
            type="text"
            aria-invalid={Boolean(errors.speakerName)}
            {...register("speakerName")}
          />
          {errors.speakerName && (
            <p className="fieldError">{errors.speakerName.message}</p>
          )}
        </div>
        <div className="field">
          <label className="label" htmlFor={`${fieldId}-speaker-role`}>
            Роль спікера
          </label>
          <input
            id={`${fieldId}-speaker-role`}
            className="input"
            type="text"
            aria-invalid={Boolean(errors.speakerRole)}
            {...register("speakerRole")}
          />
          {errors.speakerRole && (
            <p className="fieldError">{errors.speakerRole.message}</p>
          )}
        </div>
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
