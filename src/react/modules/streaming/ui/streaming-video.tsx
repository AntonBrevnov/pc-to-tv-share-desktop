import { StreamingVideoEmpty } from "./streaming-video-empty";
import { forwardRef } from "react";
import styles from './streaming-video.module.scss';

interface StreamingVideoProps {
    isEnabled: boolean;
}

export const StreamingVideo = forwardRef<HTMLVideoElement, StreamingVideoProps>(
  ({ isEnabled }, ref) => {
    return (
      <>
        {!isEnabled && <StreamingVideoEmpty />}
        <video ref={ref} className={styles.root} autoPlay playsInline muted />
      </>
    );
  },
);

StreamingVideo.displayName = 'StreamingVideo';