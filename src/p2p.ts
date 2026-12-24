// Real-time P2P multiplayer — free, no account, no paid server.
// WebRTC data channel between the two browsers. Signalling is manual
// code exchange (host creates an offer code, guest replies with an answer
// code) because a hosted signalling/broker server would be a third-party
// dependency; manual exchange works anywhere the codes can be pasted
// (Messenger, etc.) and is labelled honestly in the UI. STUN uses
// Google's free public STUN servers; there is no TURN relay, so a small
// share of strict-NAT pairs may fail to connect — the UI says so.
// Positions sync live (~10 Hz) over the data channel once connected.

export interface PeerState {
  name: string;
  color: string;
  number: string;
  circuitId: string;
  x: number;
  y: number;
  h: number;
  speedKmh: number;
  lap: number;
  dist: number;
  ts: number;
}

const ICE: RTCConfiguration = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
    { urls: "stun:stun2.l.google.com:19302" },
    { urls: "stun:stun.cloudflare.com:3478" },
  ],
  iceCandidatePoolSize: 4,
};

function encodeCode(obj: unknown): string {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return "F1P2P1." + btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function decodeCode<T>(code: string): T {
  const trimmed = code.trim().replace(/\s+/g, "");
  if (!trimmed.startsWith("F1P2P1.")) throw new Error("Not an F1 P2P code (must start with F1P2P1.)");
  const b64 = trimmed.slice(7).replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes)) as T;
}

async function waitIce(pc: RTCPeerConnection): Promise<void> {
  if (pc.iceGatheringState === "complete") return;
  await new Promise<void>((resolve) => {
    const done = () => resolve();
    const timer = window.setTimeout(done, 6500); // give STUN srflx time on slow networks
    pc.addEventListener("icegatheringstatechange", () => {
      if (pc.iceGatheringState === "complete") {
        window.clearTimeout(timer);
        done();
      }
    });
  });
}

export type P2PStatus = "idle" | "offer-ready" | "answer-ready" | "connecting" | "connected" | "closed" | "error";

export class P2PRace {
  private pc: RTCPeerConnection | null = null;
  private channel: RTCDataChannel | null = null;
  status: P2PStatus = "idle";
  remote: PeerState | null = null;
  onStatus: ((s: P2PStatus, detail?: string) => void) | null = null;
  onRemote: ((s: PeerState) => void) | null = null;

  private setStatus(s: P2PStatus, detail?: string) {
    this.status = s;
    this.onStatus?.(s, detail);
  }
  private wireChannel(ch: RTCDataChannel) {
    this.channel = ch;
    ch.onopen = () => this.setStatus("connected");
    ch.onclose = () => this.setStatus("closed");
    ch.onerror = () => this.setStatus("error", "Data channel error");
    ch.onmessage = (e) => {
      try {
        const msg = JSON.parse(String(e.data)) as PeerState & { kind?: string };
        if (msg.kind === "state") {
          this.remote = msg;
          this.onRemote?.(msg);
        }
      } catch { /* ignore malformed */ }
    };
  }
  private newPc(): RTCPeerConnection {
    this.close();
    const pc = new RTCPeerConnection(ICE);
    this.pc = pc;
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === "failed") {
        this.setStatus("error", "Connection failed — strict NAT may need a TURN relay (not available free). Try another network.");
      } else if (pc.connectionState === "disconnected" || pc.connectionState === "closed") {
        if (this.status === "connected") this.setStatus("closed");
      }
    };
    pc.ondatachannel = (e) => this.wireChannel(e.channel);
    return pc;
  }

  /** Host step 1: create the offer code to send to the other driver. */
  async createOffer(): Promise<string> {
    const pc = this.newPc();
    const ch = pc.createDataChannel("f1-race", { ordered: false, maxRetransmits: 0 });
    this.wireChannel(ch);
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    await waitIce(pc);
    this.setStatus("offer-ready");
    return encodeCode({ kind: "offer", sdp: pc.localDescription?.sdp ?? offer.sdp });
  }

  /** Guest step 1: paste host offer, get the answer code to send back. */
  async acceptOffer(code: string): Promise<string> {
    const parsed = decodeCode<{ kind: string; sdp: string }>(code);
    if (parsed.kind !== "offer" || !parsed.sdp) throw new Error("That code is not a host offer code.");
    const pc = this.newPc();
    await pc.setRemoteDescription({ type: "offer", sdp: parsed.sdp });
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    await waitIce(pc);
    this.setStatus("answer-ready");
    return encodeCode({ kind: "answer", sdp: pc.localDescription?.sdp ?? answer.sdp });
  }

  /** Host step 2: paste the guest answer code to connect. */
  async acceptAnswer(code: string): Promise<void> {
    if (!this.pc) throw new Error("Create an offer code first.");
    const parsed = decodeCode<{ kind: string; sdp: string }>(code);
    if (parsed.kind !== "answer" || !parsed.sdp) throw new Error("That code is not a guest answer code.");
    this.setStatus("connecting");
    await this.pc.setRemoteDescription({ type: "answer", sdp: parsed.sdp });
  }

  sendState(state: PeerState): void {
    if (this.channel?.readyState !== "open") return;
    try {
      this.channel.send(JSON.stringify({ kind: "state", ...state }));
    } catch { /* channel closing */ }
  }

  close(): void {
    try { this.channel?.close(); } catch { /* noop */ }
    try { this.pc?.close(); } catch { /* noop */ }
    this.channel = null;
    this.pc = null;
    this.remote = null;
    if (this.status !== "idle") this.setStatus("idle");
  }
}
