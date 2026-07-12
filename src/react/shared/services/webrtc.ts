import { Socket, io } from 'socket.io-client';
import { WS_IP, WS_PORT } from '../lib/env';

import { ERRORS } from '../constants/errors';
import { toast } from 'react-toastify';

export class WebRTC {
  private static _socket: Socket | null = null;
  private static _peerConnection: RTCPeerConnection | null = null;
  private static _intervalId: NodeJS.Timeout | null = null;

  static connect(): boolean {
    try {
      const socketUrl = `ws://${WS_IP}:${WS_PORT}`;

      this._socket = io(socketUrl, {
        transports: ['websocket'],
      });

      this._peerConnection = new RTCPeerConnection({
        iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
      });

      this.createKeepAliveChannel();

      this._socket.on('answer', async data => {
        if (this._peerConnection) {
          await this._peerConnection.setRemoteDescription(new RTCSessionDescription(data));
        }
      });

      this._socket.on('candidate', candidate => {
        if (this._peerConnection) {
          this._peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
        }
      });

      toast('Соединение установлено', { type: 'success' });

      return true;
    } catch (error) {
      const message = (error as Error).message;
      toast(ERRORS.somethingWentWrongWithReason(message), { type: 'error' });

      return false;
    }
  }

  static disconnect() {
    try {
      if (this._intervalId) {
        clearInterval(this._intervalId);
        this._intervalId = null;
      }

      this._socket?.disconnect();
      this._socket?.close();
      this._socket = null;

      this._peerConnection?.close();
      this._peerConnection = null;

      toast('Соединение разровано', { type: 'success' });

      return true;
    } catch (error) {
      const message = (error as Error).message;
      toast(ERRORS.somethingWentWrongWithReason(message), { type: 'error' });

      return false;
    }
  }

  static async send(stream: MediaStream) {
    if (!this._socket || !this._peerConnection) {
      return false;
    }

    try {
      stream.getTracks().forEach(track => this._peerConnection?.addTrack(track, stream));

      const audioSender = this._peerConnection.getSenders().find(sender => sender.track?.kind === 'audio');
      if (audioSender) {
        const params = audioSender.getParameters();

        params.encodings = [
          {
            maxBitrate: 320000,
          },
        ];

        await audioSender.setParameters(params);
      }

      const videoSender = this._peerConnection.getSenders().find(sender => sender.track?.kind === "video");
      if (videoSender) {
        const params = videoSender.getParameters();

        params.encodings = [
          {
            maxBitrate: 20000000,
            maxFramerate: 60,
            scaleResolutionDownBy: 1,
          },
        ];

        await videoSender.setParameters(params);
      }

      const offer = await this._peerConnection.createOffer();
      await this._peerConnection.setLocalDescription(offer);
      this._socket?.emit('offer', { sdp: offer.sdp, type: offer.type });

      return true;
    } catch (error) {
      const message = (error as Error).message;
      toast(ERRORS.somethingWentWrongWithReason(message), { type: 'error' });

      return false;
    }
  }
  
  private static createKeepAliveChannel() {
    try {
      if (!this._peerConnection) {
        throw new Error('Peer connection is not established');
      }
      
      const channel = this._peerConnection.createDataChannel('keepalive');

      channel.onopen = () => {
        this._intervalId = setInterval(() => {
          if (channel.readyState === 'open') {
            channel.send('ping');
          }
        }, 5000);
      };

      channel.onerror = (error) => {
        console.log('Data channel error:', error);
        toast(ERRORS.somethingWentWrongWithReason("Ошибка создания канала"), { type: 'error' });
      };
    } catch (error) {
      const message = (error as Error).message;
      toast(ERRORS.somethingWentWrongWithReason(message), { type: 'error' });
    }
  }
}
