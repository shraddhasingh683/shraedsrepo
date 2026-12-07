# AEM Forms EDS Site and Workspace Integrations Console

Adaptive Forms on Edge Delivery Services, with a fullscreen Experience Workspace app foundation.

## Environments
- Preview: https://main--shraedsrepo--shraddhasingh683.aem.page/
- Live: https://main--shraedsrepo--shraddhasingh683.aem.live/

## Documentation
Before using the aem-boilerplate, we recommand you to go through the documentation on [www.aem.live](https://www.aem.live/docs/) and [experienceleague.adobe.com](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/authoring), more specifically:

- [Getting Started Guide](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/edge-dev-getting-started)
- [Creating Blocks](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/create-block)
- [Content Modelling](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/content-modeling)
- [Working with Tabular Data / Spreadsheets](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/tabular-data)

Furthremore, we encourage you to watch the recordings of any of our previous presentations or sessions:
- [Getting started with AEM Forms Authoring and Edge Delivery Services](https://experienceleague.adobe.com/en/docs/events/experience-manager-gems-recordings/gems2024/edge-delivery-for-aem-forms)

## Prerequisites

- nodejs 18.3.x or newer
- AEM Cloud Service release 2024.8 or newer (>= `17465`)

## Installation

```sh
npm i
```

## Linting

```sh
npm run lint
```

## Local development

1. Create a new repository based on the `aem-boilerplate` template and add a mountpoint in the `fstab.yaml`
1. Add the [AEM Code Sync GitHub App](https://github.com/apps/aem-code-sync) to the repository
1. Install the [AEM CLI](https://github.com/adobe/helix-cli): `npm install -g @adobe/aem-cli`
1. Start AEM Proxy: `aem up` (opens your browser at `http://localhost:3000`)
1. Open the `{repo}` directory in your favorite IDE and start coding :)

## Experience Workspace fullscreen app

The Forms Integrations Console targets organization `shraddhasingh683` and site
`shraedsrepo`, matching this repository. Confirm that this is your Workspace
organization/site mapping and that your account has access before registration.
GitHub repository permissions do not establish Workspace configuration access.

The app is a read-only foundation with Overview, Integrations, Admin, and
Developer views. It displays allowlisted SDK context and setup guidance. It does
not manage cloud configurations, list protected integrations, test connections,
store secrets, or submit forms. Admin and Developer are workflow views, not
access-control roles. Static app assets are not restricted to those roles.

### Prerequisites and local launch

- The existing repository and AEM CLI; no frontend framework or app build is needed.
- A Workspace account with access to the intended organization/site.
- An available local port `3000` for Workspace's documented `ref=local` behavior.

From the repository directory:

```sh
aem up --no-open --no-stop-other
```

Then open:

<https://da.live/app/shraddhasingh683/shraedsrepo/tools/integrations?ref=local>

Workspace loads the app from
`http://localhost:3000/tools/integrations.html`. Opening that HTML directly is
useful for layout inspection, but cannot provide a Workspace handshake. The app
reports unavailable or timed-out connections rather than leaving a loading state.

If port `3000` is occupied, do not stop an unrelated process. Coordinate its use
before testing through Workspace.

### Hosting and registration

The app consists of:

- `tools/integrations.html`
- `tools/integrations/integrations.js`
- `tools/integrations/integrations.css`

The existing AEM-backed `fstab.yaml` does not need to be changed to host these
static code files. Workspace access and any future AEM API access are separate
requirements.

Once the code has been separately approved and made available on a hosted
reference, an authorized administrator can register it manually:

1. Open <https://da.live/config#/shraddhasingh683/shraedsrepo/>.
2. Add the following row to the `apps` tab and save it.
3. Open <https://da.live/apps#/shraddhasingh683/shraedsrepo> to find the app card.

| Column | Value |
| --- | --- |
| `title` | Forms Integrations Console |
| `description` | Integration tools for administrators and developers |
| `path` | `https://da.live/app/shraddhasingh683/shraedsrepo/tools/integrations` |

Use the documented `ref` column or an app URL's `?ref=<branch-name>` when testing
hosted branch code. Without a reference override, the app must be available on
the default hosted reference. Local files alone do not make a hosted app available.

The default app URL is:

<https://da.live/app/shraddhasingh683/shraedsrepo/tools/integrations>

Register fullscreen apps in `apps`, not the editor plugin `library` tab.
This console never updates either configuration itself.

### Security and integration boundary

The official SDK is loaded from `https://da.live/nx/utils/sdk.js`. Only
organization, repository/site, path, and reference strings are displayed when
supplied. Tokens and arbitrary SDK payloads are not rendered, logged, or persisted
by the console.

Before adding privileged features, establish supported backend APIs, authoritative
user authorization, organization/environment isolation, server-side secret
references, and explicit approval/audit for writes. A successful Workspace
handshake is not proof of AEM access, administrator status, or connector access.

### Focused checks

With the existing development dependencies installed:

```sh
./node_modules/.bin/mocha --no-config --no-package \
  --require ./test/unit/setup-env.js test/unit/integrations-app.test.js
./node_modules/.bin/eslint tools/integrations/integrations.js test/unit/integrations-app.test.js
./node_modules/.bin/stylelint tools/integrations/integrations.css
```

The unit tests mock the host SDK and use the actual app HTML. A signed-in
Workspace launch is still needed to verify the real host handshake and site access.

See the official [apps and plugins documentation](https://www.aem.live/docs/ew/developing/apps-plugins)
for the SDK, hosting, local testing, and registration contract.

## Custom Form Components

Create custom form components using the interactive scaffolder:

```sh
npm run create:custom-component
```

This will guide you through creating a new custom component with:
- Interactive prompts for component name and base type
- Automatic file generation (JS, CSS, JSON)
- Automatic integration in form block with mappings


## Updating Runtime Core

The AEM Forms runtime core libraries (`@aemforms/af-core` and `@aemforms/af-formatters`) power the form rendering and validation logic. These libraries are bundled into the project using Rollup to optimize performance and ensure compatibility.

### Update Process

1. **Find the Latest Version**
   - Navigate to the [af2-web-runtime repository](https://git.corp.adobe.com/livecycle/af2-web-runtime)
   - Check the commit history or releases for the latest versions of:
     - `@aemforms/af-core`
     - `@aemforms/af-formatters`
   - Note: Both packages should typically be updated to the same version number

2. **Update Package Dependencies**
   - Manually edit `package.json` in the `devDependencies` section
   - Update both packages to the same version:
     ```json
     "@aemforms/af-core": "x.xx.xxx",
     "@aemforms/af-formatters": "x.xx.xxx"
     ```

3. **Install Dependencies**
   ```sh
   npm install
   ```
   This will download the new versions from the npm registry.

4. **Bundle the Runtime**
   ```sh
   npm run update
   ```
   
   This command runs Rollup to bundle the updated libraries into `blocks/form/rules/model/`.

5. **Verify the Update**
   - Check that files in `blocks/form/rules/model/` have been updated