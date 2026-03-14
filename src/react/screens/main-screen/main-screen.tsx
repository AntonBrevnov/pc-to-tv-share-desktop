import { Buttons, Inputs } from '@/shared/ui';

import { Recorder } from '@/modules';
import styles from './main-screen.module.scss';
import classNames from 'classnames';

export const MainScreen = () => {
    return (
      <div className={styles.root}>
        <div className={styles.section}>
          <h1 className={styles.title}>Добавьте телевизор</h1>
          <div className={styles.tvRow}>
            <Inputs.DefaultInput placeholder='Введите IP телевизора' />
            <Buttons.DefaultButton text="Добавить" />
          </div>
        </div>

        <div className={classNames(styles.recorderSection, styles.section)}>
          <Recorder.RecorderButtonTrigger onClick={() => {}} />
        </div>
      </div>
    );
}