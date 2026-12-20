import { useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { createRegistration } from "@/services/meetupsService";
import styles from "./RegistrationForm.module.css";

function createRegistrationSchema(maxTickets: number) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, { error: "Імʼя — від 2 до 50 символів" })
      .max(50, { error: "Імʼя — від 2 до 50 символів" }),
    email: z.email({ error: "Вкажіть коректний email" }),
    tickets: z.coerce
      .number()
      .int({ error: "Кількість квитків — ціле число" })
      .min(1, { error: `Від 1 до ${maxTickets} квитків` })
      .max(maxTickets, { error: `Від 1 до ${maxTickets} квитків` }),
  });
}

type RegistrationFormProps = {
  meetupId: string;
  seatsLeft: number;
  onRegistered: (seatsLeft: number) => void;
};

export function RegistrationForm({
  meetupId,
  seatsLeft,
  onRegistered,
}: RegistrationFormProps) {
  "use no memo";

  const fieldId = useId();
  const maxTickets = Math.min(5, seatsLeft);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createRegistrationSchema(maxTickets)),
    mode: "onTouched",
    defaultValues: { name: "", email: "", tickets: 1 },
  });

  const handleFormSubmit = handleSubmit(async (values) => {
    try {
      const data = await createRegistration(meetupId, values);
      toast.success(`Ви зареєструвались: ${data.registration.tickets} кв.`);
      onRegistered(data.seatsLeft);
    } catch (error) {
      setError("root", {
        message: error instanceof Error ? error.message : "Щось пішло не так",
      });
    }
  });

  return (
    <form className={styles.form} onSubmit={handleFormSubmit} noValidate>
      <h3 className={styles.title}>Реєстрація</h3>
      <div className={styles.row}>
        <div className="field">
          <label className="label" htmlFor={`${fieldId}-name`}>
            Імʼя
          </label>
          <input
            id={`${fieldId}-name`}
            className="input"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
          {errors.name && <p className="fieldError">{errors.name.message}</p>}
        </div>
        <div className="field">
          <label className="label" htmlFor={`${fieldId}-email`}>
            Email
          </label>
          <input
            id={`${fieldId}-email`}
            className="input"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email && <p className="fieldError">{errors.email.message}</p>}
        </div>
        <div className="field">
          <label className="label" htmlFor={`${fieldId}-tickets`}>
            Квитки (до {maxTickets})
          </label>
          <input
            id={`${fieldId}-tickets`}
            className="input"
            type="number"
            min={1}
            max={maxTickets}
            aria-invalid={Boolean(errors.tickets)}
            {...register("tickets")}
          />
          {errors.tickets && (
            <p className="fieldError">{errors.tickets.message}</p>
          )}
        </div>
      </div>
      {errors.root && <p className="formError">{errors.root.message}</p>}
      <button
        className="button buttonPrimary"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Реєструємо…" : "Зареєструватися"}
      </button>
    </form>
  );
}
