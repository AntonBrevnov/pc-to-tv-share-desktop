import { ScreenSelector, Streaming } from '@/modules';

import { Buttons } from '@/shared/ui';
import { WebRTC } from '@/shared/services/webrtc';
import styles from './main-screen.module.scss';
import { useState } from 'react';
import { useToggle } from '@/shared/hooks';

export const MainScreen = () => {
  const [isStreamingEnabled, setIsStreamingEnabled] = useState(false);
  const { videoRef, startStreaming, stopStreaming } = Streaming.useStreaming();

  const [isScreenSelectorOpened, _, openScreenSelector, closeScreenSelector] = useToggle(false);

  const handleApplySourceAndStartStreaming = async (sourceId: string) => {
    if (!isStreamingEnabled) {
      if (WebRTC.connect()) {
        await startStreaming(sourceId);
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
          onClick={openScreenSelector}
        />
      </div>

      {isScreenSelectorOpened && (
        <ScreenSelector.ScreenSelector
          onApply={handleApplySourceAndStartStreaming}
          onCancel={closeScreenSelector}
        />
      )}
    </div>
  );
};

