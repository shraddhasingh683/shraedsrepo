/* eslint-env mocha */
import assert from 'assert';
import fs from 'fs';
import initializeApp from '../../tools/integrations/integrations.js';

describe('Forms Integrations Console', () => {
  let root;

  beforeEach(() => {
    const html = fs.readFileSync(new URL('../../tools/integrations.html', import.meta.url), 'utf8');
    const page = new DOMParser().parseFromString(html, 'text/html');
    document.body.innerHTML = page.body.innerHTML;
    root = document.querySelector('[data-integrations-app]');
    assert.ok(root, 'the app page must provide its initialization root');
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('displays only allowlisted context as text without exposing SDK credentials', async () => {
    const org = '<img src=x onerror=alert(1)>';
    await initializeApp({
      root,
      loadSdk: async () => ({
        context: {
          org,
          repo: 'shraedsrepo',
          path: '/forms/contact',
          ref: 'main',
          secret: 'private-context-value',
        },
        token: 'private-sdk-token',
      }),
    });

    assert.strictEqual(root.querySelector('[data-connection-status]').textContent, 'Workspace connected');
    assert.strictEqual(root.querySelector('[data-context="org"]').textContent, org);
    assert.strictEqual(root.querySelector('[data-context="repo"]').textContent, 'shraedsrepo');
    assert.strictEqual(root.querySelector('[data-context="path"]').textContent, '/forms/contact');
    assert.strictEqual(root.querySelector('[data-context="ref"]').textContent, 'main');
    assert.strictEqual(root.querySelector('[data-context="org"] img'), null);
    assert.ok(!root.innerHTML.includes('private-context-value'));
    assert.ok(!root.innerHTML.includes('private-sdk-token'));
    assert.strictEqual(root.querySelector('[data-backend-status]').textContent, 'Not connected');
  });

  it('does not invent optional context that Workspace has not supplied', async () => {
    await initializeApp({
      root,
      loadSdk: async () => ({ context: { org: 'example', repo: 'forms' } }),
    });

    assert.strictEqual(root.querySelector('[data-context="path"]').textContent, 'Not provided');
    assert.strictEqual(root.querySelector('[data-context="ref"]').textContent, 'Not provided');
  });

  it('keeps all workflow views usable while the Workspace handshake is pending', async () => {
    const ready = initializeApp({
      root,
      loadSdk: () => new Promise(() => {}),
      timeoutMs: 5,
    });

    assert.strictEqual(root.querySelector('[data-view-panel="overview"]').hidden, false);
    ['integrations', 'admin', 'developer', 'overview'].forEach((view) => {
      const button = root.querySelector(`[data-view-target="${view}"]`);
      button.click();

      assert.strictEqual(button.getAttribute('aria-current'), 'page');
      const visible = [...root.querySelectorAll('[data-view-panel]')].filter((panel) => !panel.hidden);
      assert.strictEqual(visible.length, 1);
      assert.strictEqual(visible[0].dataset.viewPanel, view);
      assert.strictEqual(document.activeElement, visible[0].querySelector('h2'));
    });

    await ready;
    assert.strictEqual(root.querySelector('[data-connection-status]').textContent, 'Workspace unavailable');
  });

  it('shows SDK failures without displaying private exception details or claiming backend access', async () => {
    await initializeApp({
      root,
      loadSdk: async () => { throw new Error('private-error-token'); },
    });

    assert.strictEqual(root.querySelector('[data-connection-status]').textContent, 'Workspace unavailable');
    assert.ok(root.querySelector('[data-connection-message]').textContent.includes('Could not connect'));
    assert.ok(!root.innerHTML.includes('private-error-token'));
    assert.strictEqual(root.querySelector('[data-backend-status]').textContent, 'Not connected');
  });

  it('rejects an SDK result without usable organization and site context', async () => {
    await initializeApp({ root, loadSdk: async () => ({ context: {} }) });

    assert.strictEqual(root.querySelector('[data-connection-status]').textContent, 'Workspace unavailable');
    assert.ok(root.querySelector('[data-connection-message]').textContent.includes('context'));
  });

  it('bounds SDK initialization and ignores a handshake that finishes after timeout', async () => {
    let finishHandshake;
    const ready = initializeApp({
      root,
      loadSdk: () => new Promise((resolve) => { finishHandshake = resolve; }),
      timeoutMs: 5,
    });

    await ready;
    assert.strictEqual(root.querySelector('[data-connection-status]').textContent, 'Workspace unavailable');
    assert.ok(root.querySelector('[data-connection-message]').textContent.includes('timed out'));

    finishHandshake({ context: { org: 'late-org', repo: 'late-site' } });
    await Promise.resolve();
    assert.strictEqual(root.querySelector('[data-connection-status]').textContent, 'Workspace unavailable');
    assert.ok(!root.textContent.includes('late-org'));
  });

  it('explains standalone launch without attempting a Workspace handshake', async () => {
    await initializeApp({ root });

    assert.strictEqual(root.querySelector('[data-connection-status]').textContent, 'Workspace unavailable');
    assert.ok(root.querySelector('[data-connection-message]').textContent.includes('Open this app through Experience Workspace'));
  });
});
