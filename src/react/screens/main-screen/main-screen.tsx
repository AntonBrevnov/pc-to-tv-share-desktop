import { Buttons } from '@/shared/ui';
import { Streaming } from '@/modules';
import { WebRTC } from '@/shared/services/webrtc';
import styles from './main-screen.module.scss';
import { useState } from 'react';

export const MainScreen = () => {
  const [isStreamingEnabled, setIsStreamingEnabled] = useState(false);
  const { videoRef, startStreaming, stopStreaming } = Streaming.useStreaming();

  const handleStartStreaming = async () => {
    if (!isStreamingEnabled) {
      if (WebRTC.connect()) {
        await startStreaming();
        setIsStreamingEnabled(true);
      }
    } else {
      await stopStreaming();
      WebRTC.disconnect();
      setIsStreamingEnabled(false);
    }
  };

  return (
    <div className={styles.root}>
      <div className={styles.section}>
        <Streaming.StreamingVideo ref={videoRef} isEnabled={isStreamingEnabled} />
      </div>

      <div className={styles.section}>
        <Buttons.DefaultButton
          text={isStreamingEnabled ? 'Остановить трансляцию' : 'Запустить трансляцию'}
          onClick={handleStartStreaming}
        />
      </div>
    </div>
  );
};

