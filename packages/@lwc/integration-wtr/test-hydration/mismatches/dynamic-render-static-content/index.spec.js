import { expectConsoleCallsDev } from '../../../helpers/utils.js';

/** @type {import('../../../configs/plugins/test-hydration.js').TestConfig} */
export default {
    props: {
        showA: true,
    },
    clientProps: {
        showA: false,
    },
    snapshot(target) {
        const child = target.shadowRoot.querySelector('x-child');
        return {
            h1: child.shadowRoot.querySelector('h1'),
        };
    },
    test(target, snapshots, consoleCalls) {
        const child = target.shadowRoot.querySelector('x-child');
        const h1 = child.shadowRoot.querySelector('h1');

        expect(h1).toBe(snapshots.h1);
        expect(h1.textContent).toBe('b');

        if (process.env.DISABLE_STATIC_CONTENT_OPTIMIZATION) {
            expectConsoleCallsDev(consoleCalls, {
                error: [],
                warn: [
                    'Hydration text content mismatch on: #text - rendered on server: a - expected on client: b',
                ],
            });
        } else {
            expectConsoleCallsDev(consoleCalls, {
                error: [],
                warn: [
                    'Hydration text content mismatch on: <h1> - rendered on server: a - expected on client: b',
                ],
            });
        }
    },
};
