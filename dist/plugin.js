"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.voipPlugin = voipPlugin;
const wappmeow_1 = require("@eduh_dev021/wappmeow");
const WaVoipCoordinator_js_1 = require("./WaVoipCoordinator.js");
/**
 * WaClient plugin that exposes {@link WaVoipCoordinator} at `client.voip`.
 *
 * @example
 * ```ts
 * import { WaClient } from '@eduh_dev021/wappmeow'
 * import { voipPlugin } from '@eduh_dev021/wappmeow-voip'
 *
 * const client = new WaClient({
 *   store,
 *   sessionId: 'main',
 *   plugins: [voipPlugin({ maxConcurrentCalls: 2 })]
 * })
 *
 * client.on('voip_call_incoming', (call) => {
 *   console.log('incoming', call.callId)
 * })
 * ```
 */
function voipPlugin(options = {}) {
    return (0, wappmeow_1.defineWaClientPlugin)({
        id: '@eduh_dev021/wappmeow-voip',
        exposeAs: 'voip',
        setup(ctx) {
            return new WaVoipCoordinator_js_1.WaVoipCoordinator(ctx, options);
        },
        dispose(coordinator) {
            coordinator.dispose();
        }
    });
}
