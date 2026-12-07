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

The app opens on an Integrations landing page with Google Sheets, Adobe
Experience Platform (AEP), and Marketo cards. **Connect to AEP** opens a static
cloud-configuration creation screen; **Cancel** returns to the cards. Google
Sheets and Marketo are marked Coming soon and cannot be connected.

The AEP screen includes Title, authentication status, Client ID, Client Secret,
OAuth URL, Base URL, IMS Organization ID, and Sandbox Name. Client Secret entry,
Connect, and Save & Close remain disabled. Editable sample values are held only
in the current page; they are not saved or sent to a backend. Do not enter real
credentials. This preview does not discover configurations or integrations,
perform OAuth, submit forms, or enforce administrator/developer roles.

Workspace SDK context is available in a details section. Receiving that context
does not establish an AEP connection or verify application permissions.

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

### Hosting and catalog placement

The app consists of:

- `tools/integrations.html`
- `tools/integrations/integrations.js`
- `tools/integrations/integrations.css`

The existing AEM-backed `fstab.yaml` does not need to be changed to host these
static code files. Workspace access and any future AEM API access are separate
requirements.

The hosted feature-branch app is:

<https://da.live/app/shraddhasingh683/shraedsrepo/tools/integrations?ref=feat-ew-integrations-app>

Its EDS origin is
`https://feat-ew-integrations-app--shraedsrepo--shraddhasingh683.aem.page`.
The Git branch is `feat/ew-integrations-app`; the hosted URL uses its normalized
reference, `feat-ew-integrations-app`. New local changes are not hosted until
they have been separately approved, committed, and pushed.

#### Global For Admins & Devs card

The standard sections at <https://da.live/apps> are platform-owned content.
An authorized EW catalog maintainer must edit the Apps page in the
`adobe/da-live` content space, add a card under **For Admins & Devs**, and preview
and publish it through the platform's release process.

Suggested preview entry:

| Property | Value |
| --- | --- |
| Title | Integrations |
| Description | Preview Adobe Experience Platform cloud configuration creation. |
| Link | `https://da.live/app/shraddhasingh683/shraedsrepo/tools/integrations?ref=feat-ew-integrations-app` |

The [EW website repository's mountpoint](https://github.com/adobe/da-live/blob/main/fstab.yaml)
identifies that content source as `https://content.da.live/adobe/da-live/`.
No change to the shared `adobe/da-nx` card renderer is needed for another
standard card. This app's repository cannot self-register an entry in the global
catalog. Its deployment and its placement in that catalog are separate actions.
The category name does not enforce access permissions.

#### Optional site-specific Your Apps card

This is different from placement in the global **For Admins & Devs** section.
An authorized site administrator can add this preview row to the `apps` tab at
<https://da.live/config#/shraddhasingh683/shraedsrepo/>:

| Column | Value |
| --- | --- |
| `title` | Integrations |
| `description` | Preview Adobe Experience Platform cloud configuration creation. |
| `path` | `https://da.live/app/shraddhasingh683/shraedsrepo/tools/integrations?ref=feat-ew-integrations-app` |
| `ref` | `feat-ew-integrations-app` |

Then open:

<https://da.live/apps?ref=feat-ew-integrations-app#/shraddhasingh683/shraedsrepo>

The row's `ref` filters card visibility: a non-main card requires the matching
`ref` on the Apps listing. The `path` must independently select the intended
hosted code reference. Without an organization/site hash, the current Apps
implementation does not load site-specific cards.

After separately approving and merging the app into `main`, the launch path can
omit its query parameter and the row's `ref` can be `main` or empty. Register
fullscreen site apps in `apps`, not the editor plugin `library` tab.
This preview does not update either configuration or the platform catalog.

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
./node_modules/.bin/eslint --no-ignore tools/integrations/integrations.js test/unit/integrations-app.test.js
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