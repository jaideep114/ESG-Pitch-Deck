# Df-OS ESG Pitch Deck

Premium single-page React pitch deck for a client-agnostic manufacturing ESG solution.

## Run The Project

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deploy To GitHub Pages

This project includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Create a GitHub repository and push this project to the `main` branch.
2. In the GitHub repository, go to **Settings > Pages**.
3. Set **Build and deployment > Source** to **GitHub Actions**.
4. Open the **Actions** tab and run or wait for **Deploy to GitHub Pages**.

The public URL will usually be:

```text
https://<github-username>.github.io/<repository-name>/
```

Run the client-agnostic content check:

```bash
CLIENT_AGNOSTIC_FORBIDDEN_NAMES="ClientNameA,ClientNameB" npm run check:client-agnostic
```

On Windows PowerShell:

```powershell
$env:CLIENT_AGNOSTIC_FORBIDDEN_NAMES="ClientNameA,ClientNameB"; npm run check:client-agnostic
```

## Screenshot Assets

Place product screenshot placeholders in:

```text
public/assets/
```

Expected filenames:

```text
plant_data_input.jpg
plant_dashboards.jpg
plant_reports.jpg
enterprise_dashboards.jpg
enterprise_reports.jpg
```

Before replacing placeholders, remove or mask company names, logos, plant names, user names, and proprietary data. Use generic labels such as Plant 1, Plant 2, Enterprise ESG Dashboard, Sample ESG Report, Demo Data, and Illustrative Metrics.

## Edit Section Content

Most section copy and tile data lives in:

```text
src/App.tsx
```

Useful areas to edit:

- `sections`: top navigation labels and section anchors.
- `pressureTiles`: ESG pressure tiles and drawer content.
- `brsrTiles`: BRSR modal content.
- `dataSources`: plant-level data-source drawer content.
- `capabilities`: Df-OS capability tiles.
- `productModules`: module explorer modal content.
- `dashboardTabs`: dashboard showcase tabs and modal explanations.
- `enterprisePlants`, `enterpriseOutputs`, `ecosystemNodes`, `impacts`: final enterprise, partner, and impact sections.

Reusable UI components are in:

```text
src/components/
```

## Disable 3D Animations

The globe is implemented in:

```text
src/components/three/GlobeScene.tsx
```

It already falls back to a static visual on smaller screens, reduced-motion settings, and lower-power devices.

To force the static fallback everywhere, update `useLowPowerFallback()` in `GlobeScene.tsx` to return `true`.

To remove the globe from a section, replace `<GlobeScene />` in `src/App.tsx` with a static image or a simple gradient panel.
