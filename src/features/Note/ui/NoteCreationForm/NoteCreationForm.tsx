import { Input, Textarea } from "@/shared/ui";

import styles from "./NoteCreationForm.module.css";

export function NoteCreationForm() {
  return (
    <form className={styles.form}>
      <div className={styles.inputGroup}>
        <Input
          appearance="unboxed"
          label="Название"
          icon="Title"
          type="text"
          placeholder="Введите название"
        />
        <Input appearance="unboxed" label="Дата" icon="Calendar" type="date" />
        <Input
          appearance="unboxed"
          label="Теги"
          icon="Folder"
          type="text"
          placeholder="Введите теги"
        />
      </div>
      <Textarea
        placeholder="Введите тут текст заметки"
        autoCapitalize="sentences"
      />
    </form>
  );
}
