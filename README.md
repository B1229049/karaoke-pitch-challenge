# Karaoke Pitch Challenge — GitHub Pages 版

React + Vite + JavaScript，純前端音準挑戰。麥克風音訊在本機分析，不上傳伺服器。

## 本機執行

建議 Node.js 22。

```bash
npm install
npm test
npm run dev
```

開啟終端機顯示的 localhost 網址，允許麥克風權限。建議戴耳機。可調整移調、速度及延遲補償。

## GitHub Pages 部署

1. 建立空白公開 GitHub Repository（例如 karaoke-pitch-challenge）。
2. 在本資料夾內執行以下命令，將帳號及儲存庫名稱換成自己的：

```bash
git init
git add .
git commit -m "Initial karaoke pitch challenge"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/karaoke-pitch-challenge.git
git push -u origin main
```

3. Repository → Settings → Pages → Build and deployment → Source 選 GitHub Actions。
4. Repository → Actions → Deploy to GitHub Pages；若首次失敗，設定 Pages 後重新執行 workflow。
5. 成功後在 Settings → Pages 查看正式網址。

Vite 使用 `base: './'`，不需依 Repository 名稱修改。此設定適用目前單頁遊戲。新增歌曲資源時，請使用相對路徑或 `import.meta.env.BASE_URL`，不要使用指向網站根目錄的絕對路徑。

每次 push 至 main，GitHub Actions 會安裝依賴、測試、建置並部署 dist。

## 本機正式建置

```bash
npm run build
npm run preview
```

## 限制

目前歌曲為程式合成的小星星旋律，非商業伴奏。麥克風需要 HTTPS 或 localhost，實際音高與延遲需依設備測試。請保持遊戲頁面在前景。
