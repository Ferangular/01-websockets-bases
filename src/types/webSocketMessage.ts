import type {MessageType} from "./messageType.ts";


export interface WebSocketMessage {
    type: MessageType;
    payload: unknown;
}
