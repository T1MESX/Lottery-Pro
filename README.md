[![Lottery Pro · 控制台与观众大屏同步显示中奖号码](docs/images/dual-screen.svg)](https://github.com/T1MESX/Lottery-Pro/archive/refs/heads/develop.zip)

<div align="center">

**[下载开发版 ZIP](https://github.com/T1MESX/Lottery-Pro/archive/refs/heads/develop.zip)**　 · 　[在线稳定版](https://t1mesx.github.io/Lottery-Pro/)　 · 　[版本记录](https://github.com/T1MESX/Lottery-Pro/releases)　 · 　[反馈问题](https://github.com/T1MESX/Lottery-Pro/issues)　 · 　[English](docs/README.en.md)

当前为 <code>develop</code> 预览版。在线版仍使用 <code>main</code>。

</div>

# Lottery Pro · 现场抽奖工具

Lottery Pro 是一款适合年会、展会和社群活动的开源网页抽奖工具。主持人在电脑上切换奖项、核对名单、查看记录，观众在大屏上同步看到奖品和中奖结果。

无需注册或部署后端，打开网页就能按号码或名单抽奖。单屏也能使用。

## 先试抽一轮

1. [下载开发版 ZIP](https://github.com/T1MESX/Lottery-Pro/archive/refs/heads/develop.zip)，解压后用 Chrome 或 Edge 打开 `index.html`。在右上角「活动副标题」输入 **星光之夜 · 现场抽奖**，按 <kbd>Enter</kbd> 保存。
2. 保留默认号码 **1–100**。点击「载入示例奖项」，选中「三等奖 · 咖啡礼盒」，每轮人数会自动变成 **3**。
3. 按一次 <kbd>Space</kbd> 开始滚动，再按一次开奖。点「复制名单」可复制本轮中奖者，按「确定」返回控制台。

开启「不重复中奖」后，点舞台左下角的「候选池」可以搜索剩下的 **97** 个号码。名单核对窗口仅主持人可见，开始滚动后，大屏会轮流显示候选人的姓名或号码。

## 同一轮抽奖，两个视角

### 主持人控制台 · 准备下一轮

右侧「抽奖记录」保留了三等奖的中奖号码 **15、72、93**，和下方大屏中的结果一致。选中「二等奖 · 无线耳机」，下一轮就会抽出 **2** 人。多轮活动可以提前添加最多 **20** 个预设，按现场顺序切换。

![主持人控制台，右上角可编辑活动副标题，奖项列表已选中二等奖，抽奖记录保留三等奖结果](docs/images/console.jpg)

### 观众大屏 · 看结果

将电脑的显示模式设为**扩展**，点击「导播大屏」，把新窗口拖到投影屏上，再点窗口右上角的「全屏」。观众能看到奖项、滚动过程和中奖结果，控制台上的设置与操作记录留在主持人这边。

![观众大屏显示三等奖咖啡礼盒和三位中奖者的号码](docs/images/screen.jpg)

> 双屏使用同一台电脑、同一浏览器打开的两个窗口。请允许网站弹出窗口。另一台设备单独打开网址会创建独立的抽奖场次。

<details>
<summary><strong>查看深色控制台和开奖前的大屏</strong></summary>

光线较暗时，按 <kbd>D</kbd> 切换到深色控制台。观众大屏保留深蓝色背景，便于从远处辨认奖项和人数。

![深色控制台，三等奖每轮抽取 3 人](docs/images/night.jpg)

![开奖前的大屏，活动名下方显示奖项和人数](docs/images/ready.jpg)

</details>

## 换成自己的活动

| 你要做什么 | 操作 |
| --- | --- |
| 修改活动名称 | 在右上角直接输入，舞台随输入预览。按 <kbd>Enter</kbd> 或点击输入框外保存并同步到大屏，按 <kbd>Esc</kbd> 撤销本次编辑。清空后保存可恢复默认副标题。 |
| 按入场券号码抽 | 设置起止号码。缺席号码可在「排除号码」里填写，例如 `4, 8-12, 44`。 |
| 按名单抽 | 点击「导入名单」，或把文件拖到抽奖区。点击「候选池」搜索姓名，点击条目并确认即可排除。 |
| 提前排好奖项 | 填写奖品名、星级和人数，按需添加图片，点击「新增预设」。开启「仅抽预设奖项」后，必须先选奖项才能抽奖。 |
| 配置现场音效 | 在「音频」中点「开启音频」可使用随附的摇奖声和中奖声。背景音乐可载入本地 MP3 或 FLAC，也可以在本地将 `bgm.mp3` 放到网页同目录。 |
| 处理误操作 | 在「抽奖记录」中作废或恢复单轮结果。「重置候选池」会清空当前轮次计数，保留历史记录和手动排除项。 |
| 换电脑或公布结果 | 用 JSON 快照转移进度，用 CSV 日志核对记录，用 PNG 海报公布中奖结果。 |

### 名单怎么准备

- **Excel**（`.xlsx`、`.xls`）只读取第一张工作表的 **A 列**。从 A1 开始填写，删除表头，否则「姓名」也会参与抽奖。
- **TXT / CSV** 支持换行、空白和中英文逗号分隔。建议一行一人。包含空格的姓名请使用 Excel。
- **完全相同的条目会合并**。遇到同名参与者，建议写成 `林夏-017` 和 `林夏-042`，并在投屏前确认这些标识适合公开。

### 现场快捷键

| 按键 | 功能 | 按键 | 功能 |
| --- | --- | --- | --- |
| <kbd>Space</kbd> | 开始或停止抽奖 | <kbd>Enter</kbd> | 确认中奖喜报 |
| <kbd>P</kbd> | 开关导播大屏 | <kbd>F</kbd> | 切换全屏 |
| <kbd>D</kbd> | 切换明亮或影院模式 | <kbd>M</kbd> | 开关音频 |

## 本地运行与数据说明

**现场网络不稳定？** 提前[下载开发版源码](https://github.com/T1MESX/Lottery-Pro/archive/refs/heads/develop.zip)，解压后用 Chrome 或 Edge 打开 [`index.html`](index.html)。把 `rolling.mp3` 和 `success.mp3` 保留在同一目录。Excel 导入依赖从 jsDelivr 加载的 SheetJS，请提前准备一份 TXT 或 CSV 名单，并在活动电脑上断网彩排。

<details>
<summary><strong>副标题会保存到哪里？</strong></summary>

确认后，副标题会出现在观众大屏、中奖喜报和海报上。浏览器和后续导出的 JSON 快照会保存该名称，切换中英文也会保留。海报和日志文件名会使用这个名称。

如需定制本地版本的默认文字，可在 <code>index.html</code> 中找到 <code>SYS_CONFIG</code>，分别设置中英文的 <code>mainTitle</code>（控制台标题）、<code>subTitle</code>（默认副标题）和 <code>footerOrg</code>（页脚署名）。

</details>

<details>
<summary><strong>名单存在哪里？怎样备份？</strong></summary>

名单解析与抽奖在浏览器本地完成。当前应用没有将名单和结果上传到项目后端的逻辑。访问在线版会请求 GitHub Pages，页面还会从 jsDelivr 加载 Excel 解析库。

进度保存在浏览器的 <code>localStorage</code> 中。清除站点数据、更换浏览器或关闭隐私窗口可能导致进度丢失。正式抽奖前和重要轮次结束后，建议导出 JSON 快照。快照和日志可能包含个人信息，请妥善保存，只导入可信来源的快照。反馈问题时请使用模拟数据。

</details>

<details>
<summary><strong>中奖号码如何产生？日志可以验证什么？</strong></summary>

程序使用 Web Crypto 的 <code>crypto.getRandomValues()</code> 和拒绝采样，从当前候选池中选取中奖者。单轮内不会重复抽取同一条目，跨轮排除由「不重复中奖」控制。

日志中标为 <code>Seed Hash</code> 的字段是单独生成的随机标识。它没有绑定候选名单和抽奖结果，不能用来复算中奖号码或证明记录未被修改。

</details>

---

由 [T1MESX](https://github.com/T1MESX) 开发 · [MIT 许可证](LICENSE) · [提交反馈](https://github.com/T1MESX/Lottery-Pro/issues)
