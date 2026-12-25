import { type Logger } from '@eduh_dev021/wappmeow';
import { type BinaryNode } from '@eduh_dev021/wappmeow/transport';
import type { WaCallManager } from '../call/WaCallManager.js';
import type { WaVoipDeps } from '../types.js';
export declare function routeCallStanza(manager: WaCallManager, deps: WaVoipDeps, node: BinaryNode, logger?: Logger): Promise<string | null>;
export declare function routeCallReceipt(deps: WaVoipDeps, node: BinaryNode): Promise<boolean>;
