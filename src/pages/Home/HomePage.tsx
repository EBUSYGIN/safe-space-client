import { NoteCreationForm } from "@/features/Note/ui";
import { Title } from "@/shared/ui";

import styles from "./HomePage.module.css";

export function HomePage() {
  return (
    <div className={styles.page}>
      <Title tag={"h1"} size={"xl"} className={styles.title}>
        Создание воспоминания
      </Title>
      <NoteCreationForm />
    </div>
  );
}
