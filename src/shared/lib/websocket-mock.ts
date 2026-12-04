import { RealtimeEvent } from "../hooks/real-time-events.types";

type Listener = (event: RealtimeEvent) => void;

/**
 * Mock de WebSocket usando EventTarget.
 * Emite eventos fake em intervalos regulares para simular tempo real.
 */
class WebSocketMock extends EventTarget {
  private channel: BroadcastChannel | null = null;

  connect() {
    if (typeof BroadcastChannel === "undefined" || this.channel) return;
    this.channel = new BroadcastChannel("just-say-events");
    this.channel.onmessage = (message: MessageEvent<RealtimeEvent>) => {
      this.emit(message.data);
    };
  }

  disconnect() {
    this.channel?.close();
    this.channel = null;
  }

  subscribe(listener: Listener): () => void {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<RealtimeEvent>;
      listener(customEvent.detail);
    };
    this.addEventListener("message", handler);
    return () => this.removeEventListener("message", handler);
  }

  private emit(event: RealtimeEvent) {
    this.dispatchEvent(new CustomEvent("message", { detail: event }));
  }

  publish(event: RealtimeEvent) {
    this.emit(event);
    this.channel?.postMessage(event);
  }
}

export const websocketMock = new WebSocketMock();
