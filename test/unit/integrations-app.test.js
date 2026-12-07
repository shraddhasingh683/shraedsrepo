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

  it('starts on the integration cards and opens and closes the AEP editor', async () => {
    const ready = initializeApp({
      root,
      loadSdk: async () => ({ context: { org: 'example', repo: 'forms' } }),
    });
    const catalog = root.querySelector('[data-view-panel="integrations"]');
    const editor = root.querySelector('[data-view-panel="aep"]');

    assert.strictEqual(catalog.hidden, false);
    assert.strictEqual(editor.hidden, true);
    root.querySelector('[data-view-target="aep"]').click();
    assert.strictEqual(catalog.hidden, true);
    assert.strictEqual(editor.hidden, false);
    assert.strictEqual(document.activeElement, editor.querySelector('h1'));

    root.querySelector('[data-view-target="integrations"]').click();
    assert.strictEqual(catalog.hidden, false);
    assert.strictEqual(editor.hidden, true);
    assert.strictEqual(document.activeElement, catalog.querySelector('h1'));
    await ready;
  });

  it('prevents submission of unsaved configuration values while the host handshake is pending', async () => {
    const ready = initializeApp({
      root,
      loadSdk: () => new Promise(() => {}),
      timeoutMs: 5,
    });
    root.querySelector('[data-view-target="aep"]').click();
    const form = root.querySelector('[data-configuration-form]');
    const title = form.querySelector('[name="title"]');
    title.value = 'Unsaved demonstration configuration';
    const submission = new window.Event('submit', { bubbles: true, cancelable: true });

    assert.strictEqual(form.dispatchEvent(submission), false);
    assert.strictEqual(submission.defaultPrevented, true);
    await ready;
    assert.strictEqual(root.querySelector('[data-connection-status]').textContent, 'Workspace unavailable');
  });

  it('keeps credential entry and backend actions disabled even after receiving Workspace context', async () => {
    await initializeApp({
      root,
      loadSdk: async () => ({ context: { org: 'example', repo: 'forms' } }),
    });

    assert.strictEqual(root.querySelector('[data-connect]').disabled, true);
    assert.strictEqual(root.querySelector('[data-save]').disabled, true);
    assert.strictEqual(root.querySelector('[name="clientSecret"]').disabled, true);
    assert.strictEqual(root.querySelector('[name="clientSecret"]').value, '');
    assert.strictEqual(root.querySelector('[data-backend-status]').textContent, 'Not connected');
    root.querySelectorAll('[data-integration-unavailable]').forEach((button) => {
      assert.strictEqual(button.disabled, true);
    });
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
