# 外观约定

五个学科共用一套外观，只有主色不同。改外观先改这里的 `base.css`、`shell.js`，再重新打包。

| 想改什么 | 改哪里 |
| --- | --- |
| 学科主色 | `base.css` 开头的 `--brand`、`--brand2`（浅色、深色各一处） |
| 图里的“重点 / 答错”红 | `--acc`，不要拿它当主色 |
| 皮肤、脑、肺、肠壁等组织色 | `--skin`、`--brain`、`--lung`、`--muc`（黏膜）、`--sub`（黏膜下层）、`--mus`（肌层）等变量 |
| 彩色底上的字 | 用 `var(--on)` 或 `class="t-w"`：浅色模式白字，深色模式深字 |
| 固定深色底（胶片、监护屏）上的白字 | 写 `#fdfdfd` 或 `class="t-white"` |

- 组织色填充的图形会自动带明暗（`shell.js` 的 `volume`）；某个图形想保持平涂，加 `class="flat"`。
- 新图尽量用变量上色，写死的十六进制颜色只留给胶片、血、皮损这类写实内容，否则深色模式会刺眼。
- 打包：`node src/build.js`；首页：`node src/_tools/mkpages.js`（目录登记在 src/manifest.js）；首页缩略图：`node src/_tools/thumbs.js 页面代号`。
