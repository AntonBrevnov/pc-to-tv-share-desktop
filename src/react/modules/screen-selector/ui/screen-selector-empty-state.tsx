import styles from './screen-selector-empty-state.module.scss';

export const ScreenSelectorEmptyState = () => {
  return (
    <div className={styles.root}>
      <p className={styles.title}>Загрузка экранов...</p>
    </div>
  );
}