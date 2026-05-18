# 打工人精神工牌测试

一个手机端优先的静态单页职场人格测试，适合直接部署到 GitHub Pages。

## 本地预览

直接打开 `index.html` 即可。

## GitHub Pages 部署

1. 创建名为 `webgame` 的 GitHub 仓库。
2. 上传本目录下的 `index.html`、`styles.css`、`app.js`、`README.md`。
3. 在仓库的 Settings -> Pages 中选择 `Deploy from a branch`。
4. Branch 选择 `main`，目录选择 `/root`，保存。

## 开发者暗号

结果页顶部的 `WORK-ID ...` 是 15 题答案串的 DES 密文。默认 key 为 `WORK2026`。

```bash
python3 des_tool.py encrypt ABCDABCDABCDABC
python3 des_tool.py decrypt y6DPucXSLqWsPmvN0ns9GA
```

也可以在本地直接打开 `des_decoder.html`，粘贴 `WORK-ID ...` 后可视化查看每题选项。
