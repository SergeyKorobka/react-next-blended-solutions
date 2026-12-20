"use client";

import { useEffect, useId } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { meetupSchema, type MeetupFormValues } from "@/schemas/meetups";
import { createMeetupAction, updateMeetupAction } from "@/actions/meetups";
import type { Category, Meetup } from "@/types/meetup";
import styles from "./MeetupForm.module.css";

type MeetupFormProps = {
  title: string;
  categories: Category[];
  meetup?: Meetup;
};

export function MeetupForm({ title, categories, meetup }: MeetupFormProps) {
  const fieldId = useId();

  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(meetupSchema),
    mode: "onTouched",
    defaultValues: {
      title: meetup?.title ?? "",
      description: meetup?.description ?? "",
      category: meetup?.category,
      format: meetup?.format ?? "offline",
      city: meetup?.city ?? "",
      address: meetup?.address ?? "",
      link: meetup?.link ?? "",
      date: meetup?.date ?? "",
      time: meetup?.time ?? "19:00",
      durationMin: meetup?.durationMin ?? 90,
      price: meetup?.price ?? 0,
      capacity: meetup?.capacity ?? 50,
      speakerName: meetup?.speaker.name ?? "",
      speakerRole: meetup?.speaker.role ?? "",
    },
  });

  const format = useWatch({ control, name: "format" });

  const isNew = !meetup;

  useEffect(() => {
    if (!isNew) {
      return;
    }

    return () => reset();
  }, [isNew, reset]);

  const handleFormSubmit = async (values: MeetupFormValues) => {
    const result = meetup
      ? await updateMeetupAction(meetup.id, values)
      : await createMeetupAction(values);

    setError("root", { message: result.error });
  };

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
    >
      <h1 className={styles.title}>{title}</h1>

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

      {errors.root && (
        <p className="formError" role="alert">
          {errors.root.message}
        </p>
      )}

      <div className={styles.actions}>
        <button
          className="button buttonPrimary"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Зберігаємо…" : "Зберегти мітап"}
        </button>
        <Link
          className="button"
          href={meetup ? `/meetups/${meetup.id}` : "/meetups"}
        >
          Скасувати
        </Link>
      </div>
    </form>
  );
}
