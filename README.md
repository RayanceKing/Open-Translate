<p align="center">
  <img src="icon-256@1x.png" width="120" alt="Open Translate 图标">
</p>

<h1 align="center">Open Translate</h1>

<p align="center"><strong>轻量的网页双语翻译工具</strong><br>在原文下方就地插入译文，只翻正文，不翻导航、按钮和代码块。</p>

<p align="center">
  <a href="https://testflight.apple.com/join/6Vvybf3P"><strong>iOS / macOS 公测：加入 TestFlight →</strong></a>
</p>

<p align="center">
  <a href="#界面预览">界面预览</a> ·
  <a href="#三种形态">三种形态</a> ·
  <a href="#亮点速览">亮点速览</a> ·
  <a href="#功能">功能详解</a> ·
  <a href="#隐私">隐私</a> ·
  <a href="#安装与部署">安装与部署</a>
</p>

---

## 界面预览

**双语对照翻译效果**（Wikipedia「Translation」条目，逐段在原文下方插入译文）

![Open Translate 双语对照翻译演示](Translation-Display-optimized.gif)


蓝浅色主题下的设置界面：

**设置对话框（用户脚本）**

![设置对话框 - 蓝浅色主题](dialog-blue-light.png)

**选项设置页（浏览器扩展）**

![选项设置页 - 蓝浅色主题](options-blue-light.png)

## 三种形态

同一套翻译逻辑，三种交付形态，按需选择：

| 形态 | 适用环境 | 特点 |
| --- | --- | --- |
| Tampermonkey 用户脚本 | 任意支持用户脚本的浏览器（含 Safari） | 单文件、零构建、最省事 |
| Manifest V3 浏览器扩展 | Chrome / Edge / Firefox | 工具栏快捷面板、完整设置页、右键菜单 |
| Safari 原生 App | iOS 17+ / macOS 12+ | Xcode 工程，系统钥匙串存密钥、iCloud 同步设置；[TestFlight 公测](https://testflight.apple.com/join/6Vvybf3P) 可直接安装 |

三种形态共享：段落级双语对照、11 个可切换引擎、AI 提示词与术语库、视频双语字幕、漫画图片翻译、会话级译文缓存、敏感信息脱敏。

设计思路参考 Immersive Translate（按段落双语对照、多引擎切换、样式预设）与 OpenImmersive Translator（直连引擎、隐私优先）。代码为独立实现，未复制其源码。

## 亮点速览

| 能力 | 说明 |
| --- | --- |
| 段落级翻译 | 只处理文章与主内容的可读文本块，跳过导航 / 按钮 / 代码块 / 输入框；译文就地插在原文之后 |
| 三种显示模式 | 双语对照（默认）、仅译文、悬停显示 |
| 免密钥即可用 | Google / MyMemory / Microsoft 公共通道 + Index 翻译（B 站开源模型，免费、支持 150 种语言） |
| 模型检测 | AI 引擎一键读取接口实际提供的模型，点击标签即可填入 |
| 划词翻译 | `Alt + Shift + T` 或右键菜单，气泡内联显示，保留原文的链接与加粗格式 |
| 视频双语字幕 | YouTube / `<track>` / WebVTT 三路来源，跟随播放进度按需翻译 |
| 漫画模式 | 视觉模型识别图片文字并把译文叠回原图，Index 翻译免密钥开箱即用 |
| 术语库 | 36 个内置领域库 + 自定义译法，AI 提示词与机器翻译占位符双通道 |
| 样式与快捷键 | 8 种译文预设 + 逐项微调与实时预览、可拖动吸附的悬浮球、`Alt + T` 一键翻译 / 还原 |
| 隐私优先 | 请求直连引擎、无中转无埋点、敏感信息脱敏、译文缓存不落盘 |

## 功能

### 翻译引擎

设置页可在 11 个引擎之间随时切换，密钥按引擎独立保存：

| 引擎 | 密钥 | 说明 |
| --- | --- | --- |
| Google 翻译 | 否 | 公共 gtx 端点，速度快，高频调用可能被限流 |
| MyMemory | 否 | 公益翻译记忆库，单次 500 字符，适合兜底 |
| DeepL | 是 | 质量优秀，支持 Free / Pro 两套端点 |
| DeepLX | 自建 | 开源自托管的 DeepL 兼容服务（上游现名 DLX），无需官方 Key；填写实例地址后自动加入「自动」引擎，支持可选访问令牌与 1500 字符请求上限自动切批 |
| Microsoft 翻译 | 可选 | 默认走 Bing 翻译页使用的公开通道，无需密钥；遇到限流或需要更高配额时，可打开「使用 Azure 密钥」改用自己的 Azure 订阅（支持批量与区域选择） |
| LibreTranslate | 自建 | 开源可自部署，数据不出自己的服务器 |
| Index 翻译 | 否 | B 站开源的 Index-Translate 翻译模型，兼容 OpenAI 接口，免费、无需密钥；排在 AI 引擎首位，支持 150 种语言，全系列自带视觉编码器、原生支持 `image_url` 图片翻译（可在「漫画模式」选作视觉引擎）。公共接口会对浏览器扩展来源的请求返回 HTTP 412 风控页；Safari 原生版已自动改由 App 的网络层转发（见下方「Safari 原生版」），MV3 扩展版可改用官方本地桥接 `http://127.0.0.1:8080/v1`（`python inference/llm/call_api.py --serve`）或自建 vLLM `http://127.0.0.1:8000/v1` |
| OpenAI | 是 | 也兼容 one-api、OpenRouter、本地 Ollama 等网关 |
| DeepSeek | 是 | 国内直连友好、价格低 |
| Google Gemini | 是 | 免费额度较高，长上下文友好 |
| Claude | 是 | 已自动附加浏览器直连所需请求头 |

每个引擎卡片都有「测试连接」按钮，会用一句英文实时验证 Key 与网络是否可用，并且直接使用设置页当前输入框里的内容（刚填的 Key 不必先保存）。AI 引擎（Index 翻译、OpenAI、DeepSeek、Gemini、Claude、自定义接口）另有「检测模型」按钮：直接请求对应服务的 `/v1/models`（Gemini / Claude 走各自的模型列表接口），把接口实际提供的模型列成可点击标签，点一下即可填入「模型」输入框；它同时也是一次连通性检查，遇到 B 站 HTTP 412 风控页会给出改用本地桥接代理的具体指引（Safari 原生版的模型检测同样走原生转发）。部分第三方网关未实现模型列表接口，此时仍需手动填写模型名。

**第三方 / 自定义接口报 401**：按此顺序排查 —— ① API Key 是否已填写且有效；② 「接口地址」填到 `/v1` 即可，若粘贴了完整的 `/chat/completions` 会自动裁剪；③ 未填 Key 时扩展**不会**发送 `Authorization` 头（多数网关会把空的 `Bearer ` 判为 401）；④ 本项目只发送 `Authorization: Bearer`，若网关要求 `api-key` 等自定义头，需用本地桥接代理转换；⑤ 部分服务会拒绝浏览器扩展的 `Origin`，可改用本地桥接或自建服务。**「检测模型」能列出模型、但选任一模型翻译/测试都报 401**，通常就是第 ③ 项，或 Key 尚未同步（Safari 版现已透传表单值，并在密钥写入钥匙串后立即刷新缓存）。

Microsoft 的免费通道复刻了 Bing 翻译页自身的调用方式：先取一次 `bing.com/translator` 页面，从中解析出 `IG`、`IID` 与 `params_AbusePreventionHelper`（key + token），再把这些凭证带到 `/ttranslatev3`。凭证缓存 8 分钟，过期时（HTTP 401/403）自动刷新并重试一次。该端点由微软公开提供但不受正式 SLA 保证，若返回无法识别的页面或持续限流，请改用 Azure 密钥。

**漫画模式（图片翻译）**：在「漫画模式」里可选用 Index 翻译、OpenAI、Gemini、Claude 作为视觉引擎，模型会一次返回各文字区域的坐标、原文与译文，再把译文叠回图片。Index 翻译走与文本翻译相同的匿名 OpenAI 兼容通道，无需密钥，是唯一开箱即用的选项；它是翻译专用模型，偶尔会只返回一段纯译文而不是坐标数组，此时扩展会把该译文铺在整张图上，而不是丢弃这次结果。图片请求同样受 B 站 HTTP 412 风控约束，处理方式与文本翻译一致（Safari 原生版自动走原生转发；超过 2 MB 的图片请求仍由浏览器直接发出，因为 plist 形式的原生消息不适合承载大体积 base64）。


### 显示模式

- **双语对照**：原文在上，译文紧随其后（默认）。
- **仅译文**：隐藏原文只显示译文，适合快速浏览。
- **悬停显示**：译文默认隐藏，鼠标移到原文上才浮现。

### 视频双语字幕

播放网页视频时自动叠加双语字幕，原文与译文对照显示，跟随播放进度切换。

- **字幕来源**：优先读浏览器已解析的 `textTracks`；读不到时抓取 `<track>` 的 WebVTT 自行解析；YouTube 则从播放器响应里取 `captionTracks`（优先人工字幕，其次自动字幕），以 `json3` 格式拉取。
- **渲染**：自绘覆盖层而不是改写站点字幕，位置随播放器尺寸和全屏状态实时计算，字号按视频高度缩放。YouTube 的原生字幕窗口会自动隐藏，避免和双语层重复。
- **同步**：三路驱动互为备份——`requestAnimationFrame` 负责逐帧平滑，`timeupdate` 在动画帧被暂停时（后台标签页、页面繁忙）继续推进，另有一个 250ms 的看门狗兜住「动画帧悄悄停摆」的情况。字幕切换与定位互相隔离，任一侧出错都不会连累另一侧。
- **按需翻译**：只翻译当前时间点前后一小段字幕，播放到哪翻到哪，不会一次性把整部视频送出去。译文同样走会话缓存，同一句字幕不重复请求。
- **显示方式**：双语（原文小一号在上，译文在下）或仅译文；可调字号、距底部距离、是否加半透明底衬。
- **开关**：`Alt + S` 在单个页面切换，popup 里有「开关视频双语字幕」按钮，设置页与脚本面板可关闭自动加载。
- **不支持**：没有字幕轨的视频（直播、纯音乐、未提供文本的站点）无法生成字幕——本工具不产出语音识别文本。

### 译文样式

8 种预设：无样式、虚线下划线、左侧竖线、卡片、引用块、高亮、淡色、模糊。选中后还可在设置页微调字号、行高、字重、不透明度、文字颜色、主题色、背景色、圆角、内边距与段落间距，右侧有实时预览。

### AI 翻译

- 可自定义提示词模板，支持 `{{target}}`、`{{source}}` 变量
- 术语库：可选择领域词库或自定义译法，只将当前文本命中的术语加入提示词（见下节）
- 温度可调，长段落自动按编号批量发送，解析失败会自动降级为逐段请求

### 术语库

扩展完整设置页和用户脚本面板均提供独立的「术语库」入口。内置数据来自 [Open-Translate-Terms](https://github.com/RayanceKing/Open-Translate-Terms)，包含编程、Web3、教育、AO3、推特等 36 个领域库。词库随应用打包，使用时不访问 GitHub；安装后即使无法连接 GitHub，也可以正常匹配术语。

1. 打开「术语库」，启用术语功能，搜索并勾选需要的领域库。默认不勾选领域库，避免无意改变现有译法。
2. 在自定义术语中每行填写 `原文 = 译文`，例如 `Database = 数据库`。也可导入、导出 `source,target,tgt_lng` 格式的 CSV。
3. 选择自定义术语的目标语言范围；CSV 可为每条术语指定目标语言。旧版 AI 术语文本会自动保留，无需重新填写。
4. 修改后重新翻译已显示的网页内容，新请求会使用新词库，不会命中旧术语配置的缓存。

**AI 翻译与机器翻译的区别：**

- **AI 翻译**：通过提示词提供本次文本命中的术语，适用于 OpenAI、DeepSeek、Gemini、Claude。不会将整个领域词库都发送给模型；提示词约束可以提高一致性，但不能保证模型百分之百遵守。
- **机器翻译**：Google、Microsoft、DeepL、DeepLX、MyMemory、LibreTranslate 不使用 AI 术语提示词。需另行开启「机器翻译占位符」选项（默认关闭），在发送前保护术语、返回后恢复指定译法。这可能影响句子的自然度，更适合术语一致性优先的场景。服务破坏占位符时，该段会回退为普通翻译，不能保证术语译法，也不会把回退结果缓存为术语翻译成功。

**匹配规则：**自定义术语优先于领域库；具体目标语言的条目优先于通用条目。目标语言不匹配的词条不会参与翻译，繁体与简体词库分别处理。空译文在本项目中表示「保留原文」，而不是删除词语。较长术语优先匹配，并检查词边界，避免短词误命中其他单词内部。

自定义术语和领域库选择随完整配置一起导入、导出。词库的数据来源与版本在设置中显示；维护者可以通过下文的同步脚本更新内置快照。

### 其他

- 打开页面自动翻译，支持按域名设置「总是翻译」与「排除列表」
- 悬浮球可拖动并自动吸附左右边缘，位置随配置保存；齿轮按钮悬浮在球的上方，一键进入设置
- `Alt + T` 翻译/还原，`Alt + Shift + T` 翻译选中文本（弹出气泡，不再是 alert），`Alt + S` 开关视频字幕
- 右键菜单「翻译选中文本」（扩展）
- 设置页支持浅色/深色/跟随系统，可导出、导入 JSON 配置；脚本版面板底部同样提供「恢复默认 / 导出 / 导入」三个按钮
- 译文带会话级缓存，见下节

### 翻译缓存

翻译结果按「引擎 + 目标语言 + 源语言 + 提示词指纹 + 段落指纹」缓存，命中时不再发起任何网络请求。

- **作用范围**：扩展写在 `chrome.storage.session`（内存，不落盘），脚本写在 `sessionStorage`。刷新页面、切换标签页、后台 service worker 被系统回收后重新唤醒，都能直接命中；关闭浏览器或关闭标签页即清空。
- **有效期**：条目最多保留 12 小时，最多 2000 条，超出按写入顺序淘汰。
- **只存译文**：key 是 64 位指纹，原文不会进入缓存，即使有人翻看存储也读不到你读过什么。
- **会自动失效**：换引擎、换语言、改 AI 提示词、自定义术语、领域库选择或机器翻译术语模式都会得到不同的 key，不会误用旧译文。内置词库更新也会改变指纹。
- **手动清空**：设置页「隐私与安全 → 翻译缓存」显示当前条数并提供「清空缓存」；脚本面板在「通用 → 翻译缓存」里同样可以清空。

### 站点兼容性

YouTube 等站点会发送 `Content-Security-Policy: require-trusted-types-for 'script'`，页面主世界里任何 `element.innerHTML = "<标记字符串>"` 都会直接抛 `TypeError`，而不是静默失败。本工具的悬浮控件与字幕层都用 `innerHTML` 拼装，因此会主动创建一个 Trusted Types policy（名为 `open-translate`）把所有标记转成 `TrustedHTML` 再赋值；用户可控的插值（提示词、术语表、快捷键、密钥）另行 HTML 转义。若站点已占用同名 policy，创建会失败并被吞掉，此时退回普通字符串赋值——普通页面本来就不受影响。

> 内容脚本通常运行在隔离世界，本身豁免页面 CSP，这层加固是防御性的；但脚本版面板与悬浮球运行在页面主世界，没有它会直接失效。

## 隐私

- 翻译请求由浏览器直接发往所选引擎，没有中转服务器，也没有任何统计数据上报。
- 使用 Microsoft 免费通道时会先访问一次 `bing.com/translator` 读取公开凭证，这是该端点唯一的前置请求，不会上传任何待翻译内容。
- 默认开启「屏蔽敏感信息」：邮箱、疑似电话号码、常见 API Token 在离开浏览器前被替换为占位符，译文返回后还原。
- 所有设置与密钥保存在浏览器本地（扩展为 `chrome.storage.local`，脚本为 GM 存储），仅本机可读。
- 翻译缓存只保存译文与指纹，不保存原文，且不写入磁盘（`chrome.storage.session` / `sessionStorage`），关闭浏览器即消失。

## 已知限制

- 公共 Google 端点没有服务等级保证，部分网络环境可能无法访问。
- 不翻译输入框、代码块、预格式化文本和自身生成的内容；复杂站点可在 `SITE_RULES` 中补充选择器。
- 「仅译文」模式会临时替换段落 DOM，遇到极端动态页面还原后可能有轻微样式差异。
- 生产发行建议把 `background.js` 中的公共端点替换为自建 LibreTranslate 或带密钥的正式服务。

---

## 安装与部署

### 方式一：Tampermonkey（推荐，Safari 亦可）

1. 在浏览器安装并启用 Tampermonkey，授予其访问目标站点的权限。
2. 新建脚本，把 [`tampermonkey/open-translate.user.js`](tampermonkey/open-translate.user.js) 全部内容粘贴保存。
3. 打开任意文章页，按 <kbd>Alt</kbd> + <kbd>T</kbd>，或点击屏幕边缘的悬浮球。
4. 悬浮球可拖动，松手会自动吸附到最近的左右边缘并记住位置；上方的齿轮按钮随时打开设置。
5. 点齿轮打开设置面板，可切换引擎、填写 API Key、调整译文样式。

> Safari 的原生扩展不能直接加载 `.user.js`，Tampermonkey 是最省事的安装方式。

### 方式二：浏览器扩展（Chrome / Edge / Firefox / Safari App Extension）

**Chrome / Edge**

1. 打开 `chrome://extensions`（Edge 为 `edge://extensions`），开启「开发者模式」。
2. 选择「加载已解压的扩展程序」，指向仓库中的 [`extension/`](extension/) 目录。
3. 点击工具栏图标打开快捷面板，或右键图标 →「选项」进入完整设置页。

**Firefox 128+**

Release 提供 `*-firefox.xpi` / `*-firefox.zip`（未签名），以及配置 AMO 凭证后额外产出的 `*-firefox-signed.xpi`（已签名，正式版 Firefox 可直接安装）。它们由 [`scripts/build-firefox.mjs`](scripts/build-firefox.mjs) 从同一份 `extension/` 源码生成，文件清单与 Chrome 包完全一致，只有 `manifest.json` 不同：Firefox 不支持 `background.service_worker`，改用 `background.scripts` 事件页（`type: "module"` 保留 ESM import），并补上 `browser_specific_settings.gecko`。因此**不能直接把 `extension/` 目录加载进 Firefox**。

未签名包（临时加载）：

1. 下载 `*-firefox.zip` 并解压（或本地执行 `node scripts/build-firefox.mjs` 自行生成）。
2. 打开 `about:debugging#/runtime/this-firefox` →「临时加载附加组件」，选择解压目录中的 `manifest.json`（也可直接选 `.xpi`）。
3. 安装弹窗里允许 `http://*/*`、`https://*/*` 的站点权限，否则内容脚本不会注入。
4. 这种加载方式在浏览器重启后失效。

签名包：直接打开 `*-firefox-signed.xpi` 即可在正式版 Firefox 中安装。签名版由 workflow 用 `web-ext sign` 生成，凭证配置见下方「打包与发布」一节。若只想在 Firefox 上用、不想装扩展，方式一的 Tampermonkey 脚本同样可用。

Safari 14+ 可用 Xcode 的 **Safari Web Extension Converter** 导入 `extension/` 目录后签名运行。打包时请确认「Website Access」允许目标站点。

### 方式三：Swift 原生应用（iOS / macOS）

> **直接体验（无需 Xcode）**：[加入 TestFlight 公测](https://testflight.apple.com/join/6Vvybf3P)。用 TestFlight 安装后，到 Safari「设置 → 扩展」启用 Open Translate 并授予网站访问权限即可。下方是自行构建工程的方法。

仓库内的 [`openTranslate/`](openTranslate/) 是 Swift + Safari Web Extension 原生工程，使用同一套 `extension/` 翻译逻辑，支持：

- iOS 17+ 与 macOS 12+；
- Safari 网页注入、弹出面板、完整设置页和本地术语库；
- Apple 原生签名、归档与 App Store / TestFlight 分发；
- macOS 沙盒与 Hardened Runtime，网络权限已在工程中启用。

使用 Xcode 打开 [`openTranslate/openTranslate.xcodeproj`](openTranslate/openTranslate.xcodeproj)，选择 `openTranslate (iOS)` 或 `openTranslate (macOS)` scheme，设置自己的 Team 和 Bundle Identifier 后运行或 Archive。首次安装后需在 Safari 的「扩展」设置中启用 Open Translate，并授予目标网站访问权限。

`openTranslate/Shared (Extension)/Resources/` 是 Safari 扩展打包副本；修改浏览器扩展后，请同步 `extension/` 中的资源，再重新构建原生工程。原生版本使用 Safari 兼容的 background scripts 配置，不依赖 Chrome 专有的 service worker 启动方式。


### 打包与发布（GitHub Actions）

[`.github/workflows/pack-crx.yml`](.github/workflows/pack-crx.yml) 在推送 `main`、打任意 tag 或手动触发时构建；打 tag 时还会把产物挂到同名 GitHub Release。每次产出：

| 产物 | 说明 |
| --- | --- |
| `*.crx` / `*.zip` | Chrome / Edge，`.crx` 用 RSA 密钥签名 |
| `*-firefox.xpi` / `*-firefox.zip` | Firefox MV3 扩展，未签名 |
| `*-firefox-signed.xpi` | AMO 签名版，仅在配置了 JWT 凭证且签名成功时出现 |
| `open-translate.user.js` | 油猴脚本 |
| `SHA256SUMS.txt` | 以上全部产物的校验和 |


### 项目结构

```
extension/
  manifest.json         MV3 清单
  background.js         后台入口（Chrome service worker / Firefox 事件页）：引擎调度、缓存、脱敏
  content.js            页面扫描、批量队列、译文渲染、视频字幕
  content.css           译文样式与悬浮控件
  options.html/.css/.js 完整设置页
  popup.html/.css/.js   快捷面板
  lib/defaults.js       设置模型、语言表、样式预设
  lib/engines.js        各引擎实现（统一 translate(texts) 接口）
  lib/catalog.js        引擎元数据（供设置页渲染）
  lib/privacy.js        敏感信息脱敏
  lib/cache.js          会话级译文缓存（内存 + chrome.storage.session）
  lib/store.js          设置读写与旧版本迁移
  lib/webext.js         chrome / browser 命名空间兜底
scripts/
  build-firefox.mjs    由 extension/ 生成 Firefox MV3 包（.xpi / .zip）
tampermonkey/
  open-translate.user.js  单文件用户脚本（内含同款设置面板）
```

零依赖、原生 JavaScript。修改后重新加载扩展或脚本即可生效。

## 许可

[AGPL](LICENSE)
