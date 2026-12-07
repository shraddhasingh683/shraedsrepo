async function loadWorkspaceSdk() {
  if (window.parent === window) {
    throw new Error('outside-workspace');
  }
  // The host SDK is a browser module, not an npm dependency.
  // eslint-disable-next-line import/no-unresolved
  const { default: sdk } = await import('https://da.live/nx/utils/sdk.js');
  return sdk;
}

function initializeNavigation(root) {
  const buttons = [...root.querySelectorAll('[data-view-target]')];
  const panels = [...root.querySelectorAll('[data-view-panel]')];

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = panels.find(
        (panel) => panel.dataset.viewPanel === button.dataset.viewTarget,
      );
      if (!selected) {
        throw new Error('Console navigation target is missing.');
      }

      panels.forEach((panel) => { panel.hidden = panel !== selected; });
      buttons.forEach((item) => {
        if (item === button) {
          item.setAttribute('aria-current', 'page');
        } else {
          item.removeAttribute('aria-current');
        }
      });
      selected.querySelector('h2').focus();
    });
  });
}

export default async function initializeApp({
  root, loadSdk = loadWorkspaceSdk, timeoutMs = 10000,
}) {
  if (!root) {
    throw new Error('The integrations app root is missing.');
  }

  initializeNavigation(root);
  const status = root.querySelector('[data-connection-status]');
  const message = root.querySelector('[data-connection-message]');
  let timer;

  try {
    const { context } = await Promise.race([
      Promise.resolve().then(loadSdk),
      new Promise((resolve, reject) => {
        timer = setTimeout(() => reject(new Error('workspace-timeout')), timeoutMs);
      }),
    ]);

    if (!context || typeof context.org !== 'string' || !context.org.trim()
      || typeof context.repo !== 'string' || !context.repo.trim()) {
      throw new Error('invalid-context');
    }

    ['org', 'repo', 'path', 'ref'].forEach((key) => {
      const value = context[key];
      root.querySelector(`[data-context="${key}"]`).textContent = typeof value === 'string' && value.trim()
        ? value : 'Not provided';
    });
    status.textContent = 'Workspace connected';
    message.textContent = 'Host context received. The integration backend remains disconnected; application permissions have not been verified.';
  } catch (error) {
    status.textContent = 'Workspace unavailable';
    switch (error?.message) {
      case 'outside-workspace':
        message.textContent = 'Open this app through Experience Workspace to receive site context. You can still explore the read-only views here.';
        break;
      case 'workspace-timeout':
        message.textContent = 'The Workspace connection timed out. Check your sign-in and network connection, then reload the app.';
        break;
      case 'invalid-context':
        message.textContent = 'Workspace did not supply usable organization and site context. Check the app URL and site access, then reload.';
        break;
      default:
        message.textContent = 'Could not connect to Experience Workspace. Check your sign-in and network connection, then reload the app.';
    }
  } finally {
    clearTimeout(timer);
  }
}

const appRoot = document.querySelector('[data-integrations-app]');
if (appRoot) {
  initializeApp({ root: appRoot });
}
