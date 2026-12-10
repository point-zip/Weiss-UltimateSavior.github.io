# 引擎支持

Tyranor Next 通过具体的引擎运行时来启动游戏：它先根据目录特征识别游戏属于哪个引擎，再把启动交给对应的运行时。运行时分为四类——随 APK 分发的内置原生运行时、内置 WebView 网页壳、需要单独安装的外置 APK 引擎模块，以及 Winlator、PPSSPP、Eden 这类外置模拟器。

本页按「一个引擎一行」列出当前版本识别并支持的全部引擎。RPG Maker XP、VX、VX Ace 虽然共用同一个外置模块，也分列；RPG Maker MV 与 MZ 虽然共用一张设置卡片，同样分列。最后一张表按运行方式归类，包含经模拟器运行的引擎、主机平台与手动添加项，不与前三张表按引擎逐项对应。

## 运行方式

| 类型 | 说明 | 获取方式 |
| --- | --- | --- |
| 内置原生运行时 | 引擎运行库随 APK 打包；较大的运行库在首次启动对应引擎时解压到应用私有目录 | 安装 Tyranor Next 即具备 |
| 内置网页壳 | 用内置 WebView 加载网页式游戏，由宿主提供本地 HTTP 服务、存档桥与兼容脚本 | 安装 Tyranor Next 即具备 |
| 外置 APK 引擎模块 | 独立 Android 应用，由主 App 负责扫描、安装状态检测、启动参数下发；存档入口因模块而异，部分宿主 APK 的存档由宿主私有目录管理 | 在引擎页下载安装，或从项目发布页获取 |
| 外置模拟器 | 由第三方模拟器运行游戏，主 App 负责识别、准备启动文件 / 参数与跳转 | 自行安装 Winlator / PPSSPP / Eden |

外置模块是否安装、版本是否匹配，以引擎页显示的状态为准。主 App 不会把「未安装」误报为可用，也不会替外置模块承诺兼容性。

## 内置原生运行时

| 引擎 | 典型识别特征 | 运行方式 | 备注 |
| --- | --- | --- | --- |
| [Kirikiri / Kirikiri2](/engines/kirikiri) | `.xp3`、`startup.tjs` | Kirikiroid2 / krkrsdl3 原生运行时，可在引擎设置中切换内核 | 支持虚拟鼠标、渲染与内存参数 |
| [ONScripter](/engines/onscripter) | `nscript.dat`、`.nsa` | ONScripter 原生运行时 | 支持贴图锐化、全屏拉伸与文本编码 |
| [Artemis](/engines/artemis) | `system.ini`、`.pfs` | Artemis 原生运行时，可选官方多版本内核或自研兼容内核 | 官方内核支持启动前补丁与显示参数 |
| [SiglusEngine](/engines/siglus) | `Gameexe.dat` / `Gameexe.ini`、`Scene.pck` | Siglus 原生运行时（siglus_rs） | 支持游戏语言选择 |
| [RealLive](/engines/framebuffer#reallive) | 有效的 `SEEN.TXT`，或 `Gameexe.ini` + `SEEN####.TXT` | 与 Siglus 共用运行库的 framebuffer 运行时 | 使用 framebuffer 引擎组的文本编码设置 |
| [AVG32](/engines/framebuffer#avg32) | `Gameexe.ini` + `SEEN.TXT`（`PACL`），或 `SEEN###.TXT`（`TPC32`） | 与 Siglus 共用运行库的 framebuffer 运行时 | 使用 framebuffer 引擎组的文本编码设置 |
| [UK2（PC-98）](/engines/framebuffer#uk2) | `UK2.CFG`、`*.MES`（`<< UK2 TEXT Ver1.00 >>` 头） | 与 Siglus 共用运行库的 framebuffer 运行时 | 使用 framebuffer 引擎组的文本编码设置 |
| [FVP](/engines/fvp) | `*.hcb` / `*.bch` 脚本、`graph.bin` / `voice.bin` 等资源包 | FVP 原生运行时（rfvp） | 支持文本编码、系统字体回退与自定义字体 |
| [CMVS](/engines/cmvs) | `data/pack/script.cpz` + `start.ps3/ps2/pss` | CMVS 原生运行时（cmvs-rs） | 可在单游戏设置中指定启动配置 |
| [System35](/engines/system35) | `*.ALD`（如 `SA.ALD`）、`System39.ain` / `System39.ini` / `*.wai` / `*.bgi` / `*.alk` | System3.x 原生运行时（xsystem35） | 支持渲染后端、整数倍缩放与失焦静音 |
| [System4](/engines/system4) | `System40.ini` 或 `AliceStart.ini` | System4 原生运行时（xsystem4） | 支持文本编码、字体、手柄与跳字延迟 |
| [SystemNNN](/engines/systemnnn) | 游戏目录下的 `spt/sys.spt` | SystemNNN-Emberfall 原生运行时 | 含阅读字号、EXE 分析与调试开关 |
| [Ethornell / BGI](/engines/ethornell) | 根目录 `system.arc` 或 `system.<语言>.arc` 含 `ipl._bp` | Ethornell / BGI 原生运行时 | 实验接入，兼容性未全面验收 |
| [SoftPAL](/engines/softpal) | `data/archive.dat`；根 `archive.dat` / `Script.src`；`data.pac` / `csv.pac` 等组合 | sena-rs 原生运行时 | 实验接入；支持文本编码、界面语言、整数倍缩放与调试日志 |

## 内置网页壳

| 引擎 | 典型识别特征 | 运行方式 | 备注 |
| --- | --- | --- | --- |
| [TyranoBuilder](/engines/tyrano-vn-webother#tyranobuilder) | `index.html`、`tyrano/` | 内置 WebView 网页壳 | 支持固定 Web 服务端口、外部网络与独立存档 |
| [RPG Maker MV](/engines/rpg-maker-mv-mz#rpg-maker-mv) | `www/`、`js/rpg_core.js` | 内置 WebView：Tyranor-2.3.4 / TynMV-0.1 / TynMV-0.2 | 三种运行时可选 |
| [RPG Maker MZ](/engines/rpg-maker-mv-mz#rpg-maker-mz) | `www/`、`js/rmmz_core.js` | 内置 WebView：Tyranor-2.3.4 / TynMZ-0.2 | 两种运行时可选 |
| [VN](/engines/tyrano-vn-webother#vn) | `globalData.vndata` | 内置 WebView 网页壳 | WebView 存储；不提供文件存档接口 |
| [WebOther](/engines/tyrano-vn-webother#webother) | 通用 `index.html` 网页游戏 | 内置 WebView 网页壳 | 用于没有专用引擎特征的网页游戏 |

RPG Maker MV / MZ 的详细识别方式、版本差异和全部设置项见[RPG Maker MV / MZ](/engines/rpg-maker-mv-mz)。

## 外置 APK 引擎模块

| 引擎 | 典型识别特征 | 运行方式 | 备注 |
| --- | --- | --- | --- |
| [RPG Maker XP](/engines/rpg-maker-rgss#rpg-maker-xp) | `.rgssad`、`Game.ini` + `Data/*.rxdata` | RPG Maker RGSS 外置模块（RPGM） | 与 VX / VX Ace / mkxp-z 共用模块 |
| [RPG Maker VX](/engines/rpg-maker-rgss#rpg-maker-vx) | `.rgss2a`、`Game.ini` + `Data/*.rvdata` | RPG Maker RGSS 外置模块（RPGM） | 与 XP / VX Ace / mkxp-z 共用模块 |
| [RPG Maker VX Ace](/engines/rpg-maker-rgss#rpg-maker-vx-ace) | `.rgss3a`、`Game.ini` + `Data/*.rvdata2` | RPG Maker RGSS 外置模块（RPGM） | 与 XP / VX / mkxp-z 共用模块 |
| [mkxp-z](/engines/rpg-maker-rgss#mkxp-z) | 用户选择或内部别名 `internal.mkxp-z` | RPG Maker RGSS 外置模块（RPGM） | 由模块侧选择 mkxp-z 运行时 |
| [EasyRPG（RPG Maker 2000 / 2003）](/engines/easyrpg) | `RPG_RT.ldb` + `RPG_RT.lmt`，或 `Easy_RT.edb` + `Easy_RT.emt` | EasyRPG 宿主 APK | 2000 与 2003 共用同一个宿主，从引擎页下载 |
| [Ren'Py](/engines/renpy) | `.rpa`、`game/script.rpy`、`game/options.rpy`、`renpy/` | Ren'Py 外置模块（8.5.0 / 8.5.3 / 7.7.1），或 Ren'Py 8.6 运行时 APK | 自动模式会按游戏脚本版本选择 |
| [Ruffle / Flash](/engines/ruffle) | 顶层 `.swf`，或根 `index.html` / `index.htm` + 唯一 SWF 的叶子目录 | Ruffle 外置模块 | 支持渲染后端、画质与缩放模式 |
| [YU-RIS](/engines/yuris) | `yscfg.dat`、`pac/*.ypf`、`YS*.DLL`、`.ymv` | YU-RIS 宿主 APK | 从引擎页下载 |
| [MAGES.（impacto）](/engines/impacto) | 按 profile 识别，如 `SYSTEM.CPK`、`SCRIPT.cls`、`script.mpk`、`system.mpk` | Impacto 宿主 APK | 没有匹配 profile 的目录会列为「暂不支持」，仍可尝试运行 |
| [ShiinaRio](/engines/shiinai-rio) | 根目录同时有 `RIO.INI` 和 WARC 1.0–1.7 的 `.war` 封包 | ShiinaRio 宿主 APK | Android 11 及以上、宿主 0.1.1 及以上 |
| [AGE](/engines/age) | 根目录存在 `S4IC` 头的 `SYS4INI.BIN`（排除 `XSYS4`） | OpenMaidEngine 宿主 APK | 支持检查更新 |
| [Godot 3](/engines/godot#godot-3) | 目录内小写 `.pck` 游戏包，按文件头区分大版本 | Godot 3 外置模块 | 从引擎页「主机」分类获取 |
| [Godot 4](/engines/godot#godot-4) | 目录内小写 `.pck` 游戏包，按文件头区分大版本 | Godot 4 外置模块 | 从引擎页「主机」分类获取 |

## 第三方 APK 运行时模块

除上面固定注册的外置模块外，应用还支持按协议接入的第三方 APK 运行时模块。模块自行声明包名、可处理的游戏类型、启动参数和存档目录；主 App 负责扫描、绑定、启动分发与状态展示。它面向模块开发者，普通用户按模块提供方的说明安装即可。

这类模块不在上表中逐项列出，因为它们不是随主 App 维护的固定引擎。接入协议与示例见主仓库的[第三方 APK 运行时模块接入指南](https://github.com/Weiss-UltimateSavior/Tyranor-Next/blob/main/docs/第三方APK运行时模块接入指南.md)。

## 外置模拟器与手动添加

| 类型 | 典型识别特征 | 运行方式 | 备注 |
| --- | --- | --- | --- |
| [CatSystem2](/engines/winlator#catsystem2) | `config/startup.xml`、`*.int`、`*.cst`、`*.hg3`、`*.kcs` 等组合 | Winlator | 需要 winlator-cn 及兼容容器 |
| [PC（手动添加）](/engines/winlator#pc) | 手动选择目录并指定启动 exe | Winlator | 安装程序与崩溃处理程序排在候选最后 |
| [Android（手动添加）](/engines/android) | 手动添加已安装应用 | 直接启动 | 不参与扫描，也不提供引擎设置与存档管理 |
| [PSP](/engines/psp) | `.pbp`、`.cso`、`.iso`、`.chd` | PPSSPP | 标准版 / 黄金版可选 |
| [Nintendo Switch](/engines/switch) | `.nsp`、`.xci`、`.nca`、`.nro` | Eden | 由 Eden 自行负责兼容性 |

## 支持边界

- 当前内置原生运行库只提供 `arm64-v8a`，设备需要是 64 位 ARM 架构；主 App 最低要求 Android 8.0（API 26）。部分外置模块要求更高，例如 ShiinaRio 需要 Android 11 及以上。
- 游戏目录必须位于 Android 可访问的本地存储，并通过系统文件选择器授权。需要直接读写共享存储的引擎会在权限不足时引导授权。
- 能否运行取决于游戏使用的引擎版本、封包与加密方式、脚本和插件特性。特殊修改版可能需要调整单游戏设置或额外补丁，不能仅凭「识别成功」认定兼容。
- 外置 APK 模块由各自项目维护，主 App 只保证启动协议与状态检测；模块本身的兼容性、存档位置和运行表现以对应模块为准。
- 本页描述的是当前版本的识别与启动能力，不代表所有同引擎游戏都已逐一验收。

## 引擎详情

每个引擎的识别细节、版本差异与设置项说明见左侧「引擎支持」导航，也可以直接点击上表中的引擎名称进入对应页面。
