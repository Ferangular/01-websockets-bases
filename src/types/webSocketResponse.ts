import type {ResponseType} from "./responseType.ts";

export interface WebSocketResponse {
    type: ResponseType;
    payload: unknown;
}