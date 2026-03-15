import styles from './streaming-video-empty.module.scss';

export const StreamingVideoEmpty = () => {
    return (
      <div className={styles.root}>
        <h1 className={styles.title}>No image</h1>
      </div>
    );
}