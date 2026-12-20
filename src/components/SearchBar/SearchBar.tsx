import { Search } from "lucide-react";
import { toast } from "sonner";
import styles from "./SearchBar.module.css";

type SearchBarProps = {
  onSubmit: (query: string) => void;
};

export function SearchBar({ onSubmit }: SearchBarProps) {
  const handleFormSubmit = (formData: FormData) => {
    const query = String(formData.get("query") ?? "").trim();

    if (!query) {
      toast.error("Введіть запит для пошуку");
      return;
    }

    onSubmit(query);
  };

  return (
    <form className={styles.form} action={handleFormSubmit} role="search">
      <label className="visually-hidden" htmlFor="meetup-search">
        Пошук мітапів
      </label>
      <Search className={styles.icon} size={18} aria-hidden />
      <input
        id="meetup-search"
        className={styles.input}
        type="text"
        name="query"
        autoComplete="off"
        placeholder="Пошук за назвою, наприклад React"
      />
      <button className={styles.button} type="submit">
        Знайти
      </button>
    </form>
  );
}
