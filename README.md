# YRC-Lab Knowledge Hub

**網站入口：https://yrc-lab.github.io/lab-hub/**

這是中原大學化學系有機化學實驗室（YRC-Lab）的知識中心，收錄實驗室 SOP、儀器使用指引、新生 onboarding 教材等內容，供實驗室成員查閱與更新。

## 網站內容

- Onboarding（新生導覽）：https://yrc-lab.github.io/lab-hub/docs/onboarding
- SOP（標準作業程序）：https://yrc-lab.github.io/lab-hub/docs/sop
- Safety（安全規範）：https://yrc-lab.github.io/lab-hub/docs/safety
- Instruments（儀器指引）：https://yrc-lab.github.io/lab-hub/docs/instruments
- Resources（資源）：https://yrc-lab.github.io/lab-hub/docs/resources
- Tools（工具）：https://yrc-lab.github.io/lab-hub/docs/tools
- Admin（行政事務）：https://yrc-lab.github.io/lab-hub/docs/admin
- FAQ（常見問題）：https://yrc-lab.github.io/lab-hub/docs/faq

## 本地開發

本專案使用 [Docusaurus](https://docusaurus.io/) 建置。

安裝依賴：

```bash
yarn
```

啟動本地開發伺服器：

```bash
yarn start
```

執行後會啟動本地伺服器並自動開啟瀏覽器視窗，大部分修改可即時預覽，不需重啟伺服器。

建置靜態網站：

```bash
yarn build
```

此指令會將網站產出為靜態檔案，存放於 `build` 目錄，可用任一靜態網站服務代管。

## 部署

網站透過 GitHub Actions 自動部署。只要 push 到 `main` 分支，`.github/workflows/deploy.yml` 就會觸發建置流程（`npm ci` → `npm run build`），並將產出部署到 GitHub Pages。也可以在 GitHub Actions 頁面手動觸發（`workflow_dispatch`）。不需要手動執行部署指令。

## 多語言

網站預設語言為繁體中文（`zh-Hant`），另提供英文版（`en`）。英文翻譯檔存放於 `i18n/en/`。
