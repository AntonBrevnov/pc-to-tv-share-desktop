import { ERRORS } from '@/shared/constants/errors';
import { WebRTC } from '@/shared/services/webrtc';
import { toast } from 'react-toastify';
import { useRef } from 'react';

export const useStreaming = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startStreaming = async (sourceId?: string) => {
    try {
      await window.electronAPI.setSource(sourceId);

      streamRef.current = await navigator.mediaDevices.getDisplayMedia({
        video: {
          frameRate: {
            ideal: 60,
            max: 60,
          },
          width: {
            ideal: 3840,
          },
          height: {
            ideal: 2160,
          },
        },
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
          channelCount: 2,
        },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = streamRef.current;
      }

      if (await WebRTC.send(streamRef.current)) {
        toast('Трансляция запущена', { type: 'info' });
      }

      return true;
    } catch (error) {
      const message = (error as Error).message;
      toast(ERRORS.startStreamingError(message), { type: 'error' });
      return false;
    }
  };

  const stopStreaming = async () => {
    try {
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }

      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }

      toast('Трансляция остановлена', { type: 'info' });
    } catch (error) {
      const message = (error as Error).message;
      toast(ERRORS.stopStreamingError(message), { type: 'error' });
    }
  };

  return {
    videoRef,
    startStreaming,
    stopStreaming,
  };
};
