"use client";

import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

type MeetupsErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function MeetupsError({ retry }: MeetupsErrorProps) {
  return (
    <MessagePanel
      title="Щось пішло не так"
      text="Не вдалося завантажити мітапи. Перевірте, чи запущено сервер, і спробуйте ще раз."
      role="alert"
    >
      <button className="button" type="button" onClick={retry}>
        Спробувати ще раз
      </button>
    </MessagePanel>
  );
}
