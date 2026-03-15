import { Buttons } from "@/shared/ui";
import { FC } from 'react';
import styles from "./devices-list-empty.module.scss";

interface DevicesListEmptyProps {
    onAddButtonClick(): void;
}

export const DevicesListEmpty: FC<DevicesListEmptyProps> = ({
    onAddButtonClick
}) => {
    return (
      <div className={styles.root}>
        <div className={styles.title}>Список пуст</div>
        <div className={styles.subtitle}>Добавьте TV устройство, чтобы подключиться к нему</div>
        <Buttons.DefaultButton className={styles.button} text="Добавить TV устройство" onClick={onAddButtonClick} />
      </div>
    );
}