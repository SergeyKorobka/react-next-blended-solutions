"use client";

import { useEffect, useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { meetupSchema, type MeetupFormValues } from "@/schemas/meetups";
import { createMeetupAction } from "@/actions/meetups";
import type { Category } from "@/types/meetup";
import styles from "./MeetupForm.module.css";

type MeetupFormProps = {
  categories: Category[];
};

export function MeetupForm({ categories }: MeetupFormProps) {
  const fieldId = useId();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(meetupSchema),
    mode: "onTouched",
    defaultValues: { title: "", description: "", city: "", date: "" },
  });

  // Очищає форму, коли користувач іде зі сторінки.
  useEffect(() => {
    return () => reset();
  }, [reset]);

  const handleFormSubmit = async (values: MeetupFormValues) => {
    const result = await createMeetupAction(values);
    setError("root", { message: result.error });
  };

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
    >
      <h1 className={styles.title}>Новий мітап</h1>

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

      {errors.root && (
        <p className="formError" role="alert">
          {errors.root.message}
        </p>
      )}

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
