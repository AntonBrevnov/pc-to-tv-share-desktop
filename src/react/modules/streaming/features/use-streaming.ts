import { ERRORS } from '@/shared/constants/errors';
import { WebRTC } from '@/shared/services/webrtc';
import { toast } from 'react-toastify';
import { useRef } from 'react';

export const useStreaming = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const startStreaming = async () => {
    try {
       const stream = await navigator.mediaDevices.getDisplayMedia({
         video: true,
         audio: true,
       });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      if (await WebRTC.send(stream)) {
        toast('Трансляция запущена', { type: 'info' });
      }
    } catch (error) {
      const message = (error as Error).message;
      toast(ERRORS.startStreamingError(message), { type: 'error' });
    }
  };

  const stopStreaming = async () => {
    try {
      if (videoRef.current) {
        videoRef.current.srcObject = null;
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
