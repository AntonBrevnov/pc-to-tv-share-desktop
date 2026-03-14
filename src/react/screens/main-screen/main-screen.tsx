import { Buttons, Inputs } from '@/shared/ui';

import styles from './main-screen.module.scss';

export const MainScreen = () => {
    return (
      <div className={styles.root}>
        <h1 className={styles.title}>Добавьте новый телевизор</h1>
        <Inputs.DefaultInput />
        <Buttons.DefaultButton text="Добавить" />
      </div>
    );
}