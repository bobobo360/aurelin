/**
 * Video consultation provider abstraction.
 *
 * The consultation UI talks only to this interface, so a real service can be
 * wired in later without touching any component:
 *
 *  - Twilio Video : implement VideoProvider over `twilio-video` Room/Track APIs;
 *                   fetch an access token from an API route, then `connect()`.
 *  - LiveKit      : implement over `livekit-client` Room; token from server SDK.
 *  - Raw WebRTC   : implement over RTCPeerConnection with your own signalling.
 *
 * Swap the provider by changing `getVideoProvider()` — components never import
 * a vendor SDK directly.
 */

export type ConsultationTopic =
  | "Product Demonstration"
  | "Wrist Size and Fit"
  | "Compare Models"
  | "Strap Selection"
  | "Order Assistance";

export interface SessionOptions {
  advisorId: string;
  customerName: string;
  cameraOn: boolean;
  topic: ConsultationTopic;
}

export interface VideoSession {
  id: string;
  /** Attach the remote (advisor) stream to a media element. */
  attachRemote: (el: HTMLElement) => void;
  /** Attach the local (customer) preview stream, when camera is on. */
  attachLocal: (el: HTMLElement) => void;
  setMuted: (muted: boolean) => void;
  setCameraEnabled: (enabled: boolean) => void;
  sendChatMessage: (text: string) => void;
  onChatMessage: (handler: (from: string, text: string) => void) => () => void;
  end: () => Promise<void>;
}

export interface VideoProvider {
  readonly name: string;
  connect: (options: SessionOptions) => Promise<VideoSession>;
}

/**
 * Demo provider: no media, no network. The consultation modal renders a fully
 * simulated call on top of this, so the interface stays honest while the
 * sample site remains self-contained.
 */
export const demoVideoProvider: VideoProvider = {
  name: "demo",
  async connect(options: SessionOptions): Promise<VideoSession> {
    let chatHandler: ((from: string, text: string) => void) | null = null;
    return {
      id: `demo-${options.advisorId}`,
      attachRemote: () => {},
      attachLocal: () => {},
      setMuted: () => {},
      setCameraEnabled: () => {},
      sendChatMessage: (text) => {
        // Echo into the handler so the demo chat loop stays provider-driven.
        chatHandler?.("You", text);
      },
      onChatMessage: (handler) => {
        chatHandler = handler;
        return () => {
          chatHandler = null;
        };
      },
      end: async () => {},
    };
  },
};

export function getVideoProvider(): VideoProvider {
  return demoVideoProvider;
}
