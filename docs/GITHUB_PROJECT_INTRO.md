# ArkheCamp (源点少年) · GitHub repository and release notes kit

> **Positioning summary**: ArkheCamp (源点少年) is an open-source, bilingual (English/Chinese) AI learning community and hands-on workbench for all AI learners, with special care for non-technical developers, cross-industry founders, and youth learners alongside adults of every age. Guided by the belief that only genuine interest leads you into a broader world, ArkheCamp adapts to each individual's curiosity and mastery (因材施教) across 1,060+ courses, 9 zero-API browser AI labs, DeepTutor adaptive tracking, OpenMAIC classrooms, and a continuously growing library of immersive learning games (starting with Transformer Kingdom 2D and TokenCraft 1.01 3D). Behind the open-source community, we are building a dedicated support team of academic AI/business mentors and investment institution partners to respond to learner needs, coach project execution, and support venture growth. The software, games, labs, and curriculum are free open source under MIT + CC-BY-4.0; live 1-on-1 consultations, advisory, calls, and incubation services from the mentor and investment team are separate community/paid services.

## Repositories and video links

- **ArkheCamp (源点少年)**: https://github.com/jiangweiken22-cmd/arkhe-camp
- **Playable Knowledge Mini-Game · Transformer Kingdom (5 Worlds, zero-install offline HTML, `en` / `zh-CN`)**: https://jiangweiken22-cmd.github.io/arkhe-camp/transformer-kingdom.html
  - Direct World links (ZH): `?world=1&lang=zh-CN` .. `?world=5&lang=zh-CN`
  - Direct World links (EN): `?world=1&lang=en` .. `?world=5&lang=en`
- **Playable 3D Knowledge Mini-Game · TokenCraft 1.01: Voyage of the Word-Ship / 词灵号：玩懂大模型 (`Three.js r187` single offline HTML, `34,275` Blender 4.5.9 beveled micro-parts + 24-ray BVH AO, 10 Catmull-Clark smooth-shaded 3D characters, 5 Night-Sea Bosses, 3-layer volumetric hearth sprite Gudu tutor, Victory Chests, 23 spirit cards across `9-11` / `12-15` / `16+`, `en` / `zh-CN`)**:
  - Standalone Demo Page: https://jiangweiken22-cmd.github.io/tokencraft/
  - Standalone GitHub Repo: https://github.com/jiangweiken22-cmd/tokencraft
  - ArkheCamp Built-in Page: https://jiangweiken22-cmd.github.io/arkhe-camp/tokencraft.html (legacy compatible path retained at `spark-hearth.html`)
  - Official Gameplay & Explainer Films (`01:48` · `60fps` · `v1.01` Release):
    - `16:9` Widescreen (`1920x1080` · `60fps`): https://github.com/jiangweiken22-cmd/tokencraft/releases/download/v1.01/tokencraft-1.01-16x9.mp4
    - `9:16` Mobile Vertical (`1080x1920` · `60fps`): https://github.com/jiangweiken22-cmd/tokencraft/releases/download/v1.01/tokencraft-1.01-9x16.mp4
    - `3:4` Tablet Portrait (`1080x1440` · `60fps`): https://github.com/jiangweiken22-cmd/tokencraft/releases/download/v1.01/tokencraft-1.01-3x4.mp4
  - TokenCraft 1.01 Social Preview Image: `docs/media/tokencraft-social-preview.png`
  - Direct links: `?cinema=1&lang=zh-CN|en` · `?chapter=1..6&island=1..6&lang=zh-CN|en` · `?mode=clinic&lang=zh-CN|en` · `?mode=forge&lang=zh-CN|en` · `?codex=1&lang=zh-CN|en`
- **Online bilingual video player (GitHub Pages)**: https://jiangweiken22-cmd.github.io/arkhe-camp/
  - English walkthrough (`07:55`): https://jiangweiken22-cmd.github.io/arkhe-camp/?lang=en
  - 中文功能演示 (`07:30`): https://jiangweiken22-cmd.github.io/arkhe-camp/?lang=zh
- **Release `v1.0.0` and 1080p MP4 assets**: https://github.com/jiangweiken22-cmd/arkhe-camp/releases/tag/v1.0.0
  - English 1080p MP4 (`07:55`, `88 MB`): https://github.com/jiangweiken22-cmd/arkhe-camp/releases/download/v1.0.0/ArkheCamp-Overview-EN.mp4
  - 中文 1080p MP4 (`07:30`, `69 MB`): https://github.com/jiangweiken22-cmd/arkhe-camp/releases/download/v1.0.0/ArkheCamp-Overview-ZH.mp4
- **Social preview image (`1280×640`)**: `docs/media/social-preview.png`
- **ArkheOS (源策)**: https://github.com/jiangweiken22-cmd/arkhe-os
- **ArkheCoplay (源创)**: https://github.com/jiangweiken22-cmd/arkhe-coplay

---

## Knowledge Mini-Game · Transformer Kingdom (5 Worlds) / 知识小游戏：Transformer 王国大冒险

- **English**: **Transformer Kingdom** is an original 16-bit pixel-platformer knowledge mini-game (`MIT` license) designed for learners aged 9-12 as well as teens and adults. It runs zero-install and zero-network on GitHub Pages ([Play Full 5-World Map](https://jiangweiken22-cmd.github.io/arkhe-camp/transformer-kingdom.html?lang=en)) and embeds inside ArkheCamp's AI Enlightenment Hub, 1,060-course Catalog, and Immersive Classroom via `?world=1..5` deep links. Across 5 gameplay modes, learners trace the complete inference path from raw text to output token with 5 in-modal principle sandbox toys, live next-step `? Help` hints, mistake diagnosis linked to a 5-stage Codex, 3-star ratings, mobile portrait support (`390×844`), and a full-pipeline animated replay.
- **中文**：**Transformer 王国大冒险** 是一款原创 16-bit 像素闯关知识小游戏（`MIT` 协议），覆盖 9-12 岁小学段及青少年与成人学习者。支持 GitHub Pages 零安装离线试玩（[进入 5 大世界地图](https://jiangweiken22-cmd.github.io/arkhe-camp/transformer-kingdom.html?lang=zh-CN)），并在 ArkheCamp 的 AI 启蒙中心、1,060 门课程目录与沉浸课堂中按 `?world=1..5` 直达关卡。游戏通过 5 种闯关玩法完整串讲从原始文本到输出词元的推理过程，内置 5 个课前原理小玩具、实时 `? 提示`、5 阶段图鉴错因诊断、三星通关冷知识与全链路动画回放。

### 5-World Curriculum Mapping / 5 大世界课程锚点

| World | Gameplay Mode / 闯关玩法 | Transformer Concept / 核心原理 | Course Anchors | Direct Play Link |
| :--- | :--- | :--- | :--- | :--- |
| **World 1** | Brick-bonk BPE merger + 2D semantic starfield (`King - Man + Woman = Queen`, `Tokyo - Japan + France = Paris` / `东京 - 日本 + 法国 = 巴黎`) | BPE subword tokenization & semantic vector arithmetic / 子词合并与词向量加减 | `REQ-01-001`, `LAB-01-001..004`, `KNW-03-003` | [EN](https://jiangweiken22-cmd.github.io/arkhe-camp/transformer-kingdom.html?world=1&lang=en) · [中文](https://jiangweiken22-cmd.github.io/arkhe-camp/transformer-kingdom.html?world=1&lang=zh-CN) |
| **World 2** | Clocktower RoPE gear puzzle + collision radar + relative-distance shift + 32K extrapolation | Rotary Position Embedding & astrolabe dial (`Dog bites man` vs `Man bites dog`) / 旋转位置编码与长上下文外推 | `SEM-03-008`, `REQ-02-002` | [EN](https://jiangweiken22-cmd.github.io/arkhe-camp/transformer-kingdom.html?world=2&lang=en) · [中文](https://jiangweiken22-cmd.github.io/arkhe-camp/transformer-kingdom.html?world=2&lang=zh-CN) |
| **World 3** | Dual-head spotlight stage + Softmax 100% battery conservation + Causal Mask glass shield + Act 3 polysemy "Apple" boss | Multi-head attention, causal masking & context disambiguation (`咬一口红苹果很甜，再打开苹果 -> 手机`) / 多头注意力与上下文消歧 | `REQ-02-001`, `SEM-03-004`, `KNW-01-018` | [EN](https://jiangweiken22-cmd.github.io/arkhe-camp/transformer-kingdom.html?world=3&lang=en) · [中文](https://jiangweiken22-cmd.github.io/arkhe-camp/transformer-kingdom.html?world=3&lang=zh-CN) |
| **World 4** | Underground `+x` residual bypass pipes + RMSNorm lamps + live 3-layer oscilloscope + FFN bookshelf (`[Paris]`) + Act 2 KV-Cache GQA 4:1 piston vs sliding-window memory loss | Residual connections, RMSNorm, FFN lookup & GQA KV-Cache compression / 残差连接、归一化、前馈知识检索与显存权衡 | `REQ-02-002`, `REQ-04-004`, `LAB-01-006`, `SEM-03-002`, `SEM-02-010` | [EN](https://jiangweiken22-cmd.github.io/arkhe-camp/transformer-kingdom.html?world=4&lang=en) · [中文](https://jiangweiken22-cmd.github.io/arkhe-camp/transformer-kingdom.html?world=4&lang=zh-CN) |
| **World 5** | Speculative decoding relay (`1B` draft + `70B` parallel verify scan), `Beam=3` parallel pipes, live 4-bar Softmax chart with `Top-p 90%` cutoff gate, `5-1` / `5-2` tracks | Sampling Temperature, nucleus (`Top-p`) cutoff, beam search & speculative decoding / 温度核采样、束搜索与投机解码 | `REQ-01-002`, `LAB-01-005` | [EN](https://jiangweiken22-cmd.github.io/arkhe-camp/transformer-kingdom.html?world=5&lang=en) · [中文](https://jiangweiken22-cmd.github.io/arkhe-camp/transformer-kingdom.html?world=5&lang=zh-CN) |

### Gameplay Screenshots / 实机画面图集

#### Gallery A: Overworld, Interactive Toys & Worlds 1-2

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="media/game-tk-01-overworld.jpg" alt="5-Island Transformer Kingdom Overworld Map" width="100%" />
      <p><strong>1. Overworld Map / 五岛大地图</strong><br /><sub>5 worlds with 3-star ratings, stone bridges, waterfall, sailboat, and <code>START HERE!</code> guide.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="media/game-tk-02-widgets.jpg" alt="Interactive In-Modal Principle Toys" width="100%" />
      <p><strong>2. Interactive Principle Toys / 交互原理小玩具</strong><br /><sub>Temperature + <code>Top-p 90%</code> slider toy and clickable Flashlight Attention toy for ages 9-12.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="media/game-tk-03-world1-nebula.jpg" alt="World 1 Act 2 Semantic Vector Starfield" width="100%" />
      <p><strong>3. World 1 Act 2: Semantic Starfield / 语义向量星空</strong><br /><sub>2D vector arithmetic (<code>Tokyo - Japan + France = Paris</code> / <code>东京 - 日本 + 法国 = 巴黎</code>).</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="media/game-tk-04-world2-clocktower.jpg" alt="World 2 Clocktower RoPE Gears and Collision Radar" width="100%" />
      <p><strong>4. World 2: Clocktower RoPE Gears / 钟楼旋转齿轮</strong><br /><sub>RoPE gears, collision radar, and astrolabe dial contrasting <code>Dog bites man</code> vs <code>Man bites dog</code>.</sub></p>
    </td>
  </tr>
</table>

#### Gallery B: Worlds 3-5, Mobile & 3-Star Mastery

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="media/game-tk-05-world3-apple-boss.jpg" alt="World 3 Act 3 Boss Polysemy Apple Disambiguation" width="100%" />
      <p><strong>5. World 3 Boss: Polysemy "Apple" / 多义词“苹果”消歧</strong><br /><sub>Dual spotlight cones and Causal Mask glass shield resolving <code>咬一口红苹果很甜，再打开苹果 -&gt; 手机</code>.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="media/game-tk-06-world4-cavern.jpg" alt="World 4 Crystal Residual Cavern and KV-Cache" width="100%" />
      <p><strong>6. World 4: Residual Cavern &amp; KV-Cache / 残差洞窟与显存压缩</strong><br /><sub><code>+x</code> bypass pipes, RMSNorm lamps, FFN bookshelf <code>[Paris]</code>, live 3-layer oscilloscope, and GQA 4:1 piston.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="media/game-tk-07-world5-castle.jpg" alt="World 5 Multi-Biome Decoding Castle Sprint" width="100%" />
      <p><strong>7. World 5: Decoding Castle Sprint / 解码城堡冲刺</strong><br /><sub><code>Beam=3</code> pipes, <code>70B</code> parallel verify scan, live 4-bar Softmax chart with <code>Top-p 90%</code> gate, <code>5-1</code> / <code>5-2</code> tracks.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="media/game-tk-08-mobile-stars.jpg" alt="Responsive 390x844 Mobile Portrait Overworld and 3-Star Victory Modal" width="100%" />
      <p><strong>8. Mobile (<code>390×844</code>) &amp; 3-Star Victory / 手机竖屏与三星通关</strong><br /><sub>Portrait overworld paired with the 3-star victory modal and AI Doctor secret fact.</sub></p>
    </td>
  </tr>
</table>

---

## 3D Knowledge Mini-Game · TokenCraft 1.01: Voyage of the Word-Ship (Growing Game Library) / 3D 知识小游戏：词灵号：玩懂大模型（TokenCraft 1.01）

- **English**: ***TokenCraft 1.01: Voyage of the Word-Ship*** (`MIT` license, single offline HTML with vendored `Three.js r187` and zero network requests at runtime) builds all 8 ports, 10 Catmull-Clark `SUBSURF` smooth-shaded 3D characters (3-layer volumetric Hearth Sprite Gudu, Bridge Navigator XingSuo, Card-Wielding Navigator, Veteran Postman, Stargazer, Water-Library Curator, Clockmaker, Harbormaster, Alchemist, and Master Blacksmith), 5 articulated Night-Sea Bosses (`3,273` parts), the Scriptorium cabin, and the six-legged walking steam airship in Blender 4.5.9 into `34,275` beveled micro-parts baked with 24-ray BVH ambient occlusion. An 84-second, 11-shot real-time 3D opening film (`?cinema=1`) and a 16-bar polyphonic Web Audio pastoral score set the stage. At each port, Gudu points out the fault and what to watch in two brief steps before learners play 23 parameter-patch spirit cards into an offline 8D causal kernel across three levels (`?tier=t1|t2|t3` for `9-11`, `12-15`, and `16+`, aligned with Code.org *How AI Works* and MIT *Day of AI*, with 180-degree card flips showing equations and runnable PyTorch/MCP code). Winning opens Victory Chests with Spark Coins, 8 mastery badges, and 5 Navigator Ranks (`Lv.1..5`). Two finales test unseen holdout tickets in **5 Night-Sea Storm Amphitheater Boss Duels (`?mode=clinic`)** and train agents at the **Dawn Marble Forge (`?mode=forge`)** with a 30-step `trainLoss / valLoss` curve, editable RAG/MCP rules, `P`-key wallpapers, and `1200x1600` (`3:4`) tarot PNG export. Links: [Standalone Demo Page](https://jiangweiken22-cmd.github.io/tokencraft/) · [Standalone Repo](https://github.com/jiangweiken22-cmd/tokencraft) · [ArkheCamp Built-in (EN)](https://jiangweiken22-cmd.github.io/arkhe-camp/tokencraft.html?lang=en) · [中文](https://jiangweiken22-cmd.github.io/arkhe-camp/tokencraft.html?lang=zh-CN) · `01:48` `60fps` Films: [`16:9`](https://github.com/jiangweiken22-cmd/tokencraft/releases/download/v1.01/tokencraft-1.01-16x9.mp4) / [`9:16`](https://github.com/jiangweiken22-cmd/tokencraft/releases/download/v1.01/tokencraft-1.01-9x16.mp4) / [`3:4`](https://github.com/jiangweiken22-cmd/tokencraft/releases/download/v1.01/tokencraft-1.01-3x4.mp4).
- **中文**：**《词灵号：玩懂大模型》**（*TokenCraft 1.01: Voyage of the Word-Ship*，`MIT` 协议，内嵌 `Three.js r187` 零外部请求的离线单文件 HTML）用 Blender 4.5.9 构建全航线 8 座站点、10 位经 Catmull-Clark `SUBSURF` 细分平滑着色的 3D 角色（三层体积火焰咕嘟、少年领航员星梭、持牌领航员，以及老邮差、观星学者、水上藏书院馆长、钟表匠、船坞港务长、水晶炼金师、天工锻造宗师）、5 尊多关节夜海巨兽（`3,273` 零件）与六足步行飞船，共 `34,275` 个倒角微零件并烘焙 24 射线 BVH AO 顶点光影。游戏内置 84 秒 11 镜四幕 3D 开场电影（`?cinema=1`）和 16 小节多声部田园配乐。每到一站，咕嘟先分两步说明故障原因与观察重点，引导学习者打出 23 张参数补丁灵枢卡修改离线 8 维因果计算核；课程衔接 Code.org《How AI Works》与 MIT《Day of AI》，支持 `9-11` / `12-15` / `16+` 三档切换与 180 度翻牌查看算式和 PyTorch/MCP 代码，通关开启星火宝箱结算星火币、8 枚核心机制徽章与 5 阶领航员头衔。两处终章提供**夜海风暴古剧场 5 尊巨兽新工单盲测对决（`?mode=clinic`）**与**破晓大理石圣殿 5 槽造物铁砧（`?mode=forge`）**，支持 `P` 键壁纸和离线导出 `1200x1600` 命定词灵塔罗卡。入口：[独立 Demo 主页](https://jiangweiken22-cmd.github.io/tokencraft/) · [独立仓库](https://github.com/jiangweiken22-cmd/tokencraft) · [ArkheCamp 内置中文](https://jiangweiken22-cmd.github.io/arkhe-camp/tokencraft.html?lang=zh-CN) · [English](https://jiangweiken22-cmd.github.io/arkhe-camp/tokencraft.html?lang=en) · `01:48` `60fps` 官方实机视频：[`16:9` 横版](https://github.com/jiangweiken22-cmd/tokencraft/releases/download/v1.01/tokencraft-1.01-16x9.mp4) / [`9:16` 竖版](https://github.com/jiangweiken22-cmd/tokencraft/releases/download/v1.01/tokencraft-1.01-9x16.mp4) / [`3:4` 平板竖版](https://github.com/jiangweiken22-cmd/tokencraft/releases/download/v1.01/tokencraft-1.01-3x4.mp4)。

### TokenCraft 1.01 3D Gameplay Screenshots / 3D 实机画面图集

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="media/tc-01-title.jpg" alt="Island 1 Gudu guided teaching dock, 6 numbered Blender word-cottages, Veteran Postman, and living 3-layer flame Gudu" width="100%" />
      <p><strong>1. Island 1: Gudu Tutor, 6 Cottages &amp; Postman / 咕嘟导学、6 座词屋与老邮差</strong><br /><sub>Gudu step-by-step briefing beside 6 numbered Blender cottages, Veteran Postman, 36,000 grass blades, and Mirror Lake.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="media/tc-02-onboarding.jpg" alt="84-second 11-shot opening film Scriptorium Cabin with Card-Wielding Navigator, astrolabe, and 140 volumes" width="100%" />
      <p><strong>2. 84s 11-Shot 3D Film: Scriptorium Cabin / 领航藏书舱与持牌领航员</strong><br /><sub>140-volume Scriptorium Cabin, spinning astrolabe, and Card-Wielding Navigator casting spirit cards.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="media/tc-03-island1-causal.jpg" alt="Island 3 Venetian Water Library arched colonnade around lagoon with Resident Curator and moored RAG archive airship" width="100%" />
      <p><strong>3. Island 3: Water Library, Curator &amp; RAG Airship / 水上藏书院与查书飞艇</strong><br /><sub>Venetian lagoon colonnade, Resident Curator, moored RAG airship, and cross-island KV energy refund.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="media/tc-04-six-organs-ship.jpg" alt="Island 4 Gothic Octagonal Clocktower, 3-Ring Armillary Sphere, and Resident Clockmaker above clouds" width="100%" />
      <p><strong>4. Island 4: Clocktower, Armillary &amp; Clockmaker / 哥特八角钟塔与钟表匠</strong><br /><sub>Multi-step reasoning gears and RLVR Summit Bell across <code>34,275</code> Blender 4.5.9 beveled micro-parts.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="media/tc-05-island3-rag-dl.jpg" alt="3D spirit card 180-degree flip inspector showing real-world mental model, DPO math formula, tensor shapes, and runnable PyTorch code" width="100%" />
      <p><strong>5. 3D Card 180-Degree Flip: DPO &amp; PyTorch / 3D 翻牌公式与代码</strong><br /><sub><code>9-11</code> / <code>12-15</code> / <code>16+</code> tiers revealing mental models, DPO equations, tensor shapes, and runnable PyTorch code.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="media/tc-06-night-clinic.jpg" alt="Night-Sea Storm Amphitheater multi-turn card duel against articulated Stale Wrench Crab Boss" width="100%" />
      <p><strong>6. Storm Amphitheater: Wrench Crab Boss / 夜海古剧场巨兽盲测对决</strong><br /><sub>2-3 turn unseen-holdout duels against 5 articulated Night-Sea Bosses (<code>3,273</code> parts).</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="media/tc-07-forge-poetry.jpg" alt="Stage-clear Victory Treasure Chest awarding 240 Spark Coins, Lv.2 Word Seeker promotion, and Mastery Badge" width="100%" />
      <p><strong>7. Victory Treasure Chest: Spark Coins &amp; Ranks / 通关宝箱与头衔晋升</strong><br /><sub>Awarding 240 Spark Coins, 8 Mastery Badges, and <code>Lv.1..5</code> Navigator Rank promotions.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="media/tc-08-forge-appliance.jpg" alt="Dawn Marble Forge Sanctuary with Master Blacksmith beside the Forge Anvil and exported 1200x1600 Destined Spirit Tarot Collector Card" width="100%" />
      <p><strong>8. Dawn Marble Forge &amp; Tarot / 大理石圣殿、锻造宗师与塔罗卡</strong><br /><sub>Master Blacksmith, 5-slot Forge Anvil, 30-step loss curve, and <code>1200x1600</code> Destined Tarot PNG export.</sub></p>
    </td>
  </tr>
</table>

---

## 1. GitHub repository "About" description

### English (`183 chars`, `< 200 chars`)
```text
Open-source AI learning community for non-technical builders, founders & youth: personalized paths (1,060+ courses, 9 labs, growing 2D/3D games) + academic mentors & VC support (MIT).
```

### 简体中文 (`103 chars`)
```text
面向非专业开发者、跨行业创业者与青少年的开源 AI 学习社区（MIT）：因材施教（1,060+ 课程、9 个零 API 实验室、持续扩充的 2D/3D 学习游戏），幕后配高校 AI/商业导师与投资伙伴支持。
```

---

## 2. GitHub topics (20 tags)

```text
ai-education, edtech, socratic-tutor, project-based-learning, bilingual, ai-literacy, business-validation, entrepreneurship, pocketbase, react, typescript, excalidraw, yjs, webrtc, human-in-the-loop, rag, self-hosted, youth-incubator, adult-learning, arkhe-ecosystem
```

---

## 3. Social preview card copy (1280×640 OG image text)

### English
- **Eyebrow**: `ARKHE SUITE · PART 2 · MIT + CC-BY-4.0 OPEN SOURCE`
- **Headline**: `Only Genuine Interest Leads You Into a Broader World`
- **Subhead**: `Open-Source AI Learning Community for Non-Technical Builders, Founders & Youth · Personalized Paths (1,060+ Courses, 9 Zero-API Labs, DeepTutor & OpenMAIC) · Growing 2D/3D Learning Games · Academic Mentors & VC Support`
- **Footer**: `ArkheCamp · MIT + CC-BY-4.0 Open-Source Platform + Separate Human Mentor & Investment Partner Services`

### 中文
- **眉标**：`ARKHE 系列项目 · 第二部分 · MIT + CC-BY-4.0 开源`
- **主标题**：`只有真正的兴趣，才能带你走向更广阔的世界`
- **副标题**：`面向非专业开发者、跨行业创业者与青少年的开源 AI 学习社区 · 因材施教（1,060+ 课程、9 个零 API 实验室、DeepTutor 与 OpenMAIC）· 持续扩充的 2D/3D 学习游戏 · 高校导师与投资伙伴幕后支持`
- **底部**：`源点少年 ArkheCamp · MIT + CC-BY-4.0 开源学习平台 + 独立幕后导师与投资机构支持服务`

---

## 4. Community announcements

### 4.1 Show HN (Hacker News)
**Title:** `Show HN: ArkheCamp: Open-source bilingual AI learning community with personalized paths, 9 browser labs, and 2D/3D learning games`

**Body:**
> Hi HN,
>
> We open-sourced ArkheCamp (MIT + CC-BY-4.0), a bilingual (English/Chinese) AI learning community and hands-on workbench built for all AI learners, with particular care for non-technical builders, cross-industry founders, and youth learners alongside adults of every age.
>
> We built ArkheCamp around a simple conviction: only genuine interest leads you into a broader world. In a field that moves every week, coding barriers and dense jargon should not stop curious people from exploring how AI works and testing real project ideas.
>
> How personalized learning (因材施教) and game-based exploration fit together:
> - **1,060+ official bilingual courses (`EN` / `中文`)** across 7 pillars, 12 departments, and 4 tracks (`Track A` ages 9-11, `Track B` ages 12-15, `Track C` ages 16-18, and `Adult Builder Studio 18+` with birth years `1920-2025`), paired with 306 structured workbench teaching assets, self-selected electives, and mentor-assigned paths.
> - **Growing library of zero-install interactive learning games**: Start through play before touching code or papers. Two original offline HTML games (`MIT`) are live today: **Transformer Kingdom** (2D 5-world adventure) and **TokenCraft 1.01: Voyage of the Word-Ship** (3D WebGL2 causal deckbuilder with `34,275` Blender 4.5.9 beveled micro-parts + 24-ray BVH AO, 10 Catmull-Clark smooth-shaded 3D characters, 5 Night-Sea Bosses, 3-layer volumetric hearth sprite Gudu tutor, Spark Coins & Victory Chests, 23 spirit cards across ages 9-11 / 12-15 / 16+ with 180-degree PyTorch card backs, and a Dawn Marble Forge exporting `1200x1600` Tarot cards, live at https://jiangweiken22-cmd.github.io/tokencraft/), with more games in active development.
> - **9 deterministic zero-API browser AI labs**: Tokenizer & Temperature, Self-Attention Spotlight, Embedding & RAG refusal gate, Reasoning & Diffusion, Micrograd autograd DAG, SFT/DPO/GRPO & RLVR, KV-Cache Roofline, AI Unit Margin routing, and 20-Case Agent Eval & MCP, alongside 4 ArkheSim simulations, a 5-line spec offline Build Bench with Code X-Ray, and 26 open (28 on disk) fault-debugging ranges.
> - **DeepTutor, OpenMAIC & real-world validation**: DeepTutor runs adaptive BKT mastery tracking, a 26-concept prerequisite DAG, and anti-ghostwriting Socratic loops over 150 citations. OpenMAIC runs a 6-scene multi-agent classroom. Six-station project validation enforces database checks separating simulated customer drills from 72-hour login-free mobile QR receipts (`/receipt/:token`), 1-on-1 grounded user twins, locked forecasts (`HTTP 409`), a 12-persona pricing sandbox, Excalidraw+Yjs whiteboards, and 2-4 person WebRTC voice/screen-share rooms (`capabilities.tts: false`).
>
> **Open-source boundary and behind-the-scenes support**: Everything in the repository (software, games, labs, and open curriculum) is free open source under MIT + CC-BY-4.0 and starts locally with zero API keys via `./server/dev-up.sh`. Behind the community, we are building a dedicated support team of academic AI/business mentors and investment institution / VC partners who answer learner requests, coach execution, and support venture growth as separate community/paid services. Repo: https://github.com/jiangweiken22-cmd/arkhe-camp.

### 4.2 Reddit (`r/edtech`, `r/selfhosted`, `r/opensource`, `r/LocalLLaMA`)
**Title:** `[Open Source / MIT] ArkheCamp: Bilingual AI learning community for non-technical builders, founders & youth (1,060+ courses, 9 zero-API labs, growing 2D/3D learning games)`

**Body:**
> We released ArkheCamp under MIT + CC-BY-4.0. It is an open-source bilingual (EN/ZH) AI learning community built for non-technical developers, cross-industry founders, youth (`9-18`), and adult learners (`18+`).
>
> **Core idea**: Only genuine interest leads you into a broader world. People come to AI with different ages, goals, and backgrounds, so ArkheCamp adapts to each person's curiosity and mastery across courses, browser labs, interactive games, and hands-on business validation.
>
> **What is inside the repo today**:
> 1. **Personalized paths across 1,060+ bilingual courses**: 7 pillars x 12 departments, DeepTutor BKT mastery and prerequisite tracking, self-selected electives, mentor-assigned paths, and OpenMAIC 6-scene classrooms.
> 2. **Immersive game-based learning (growing library)**: Two zero-install offline HTML games live today: **Transformer Kingdom** (2D 5-world adventure) and **TokenCraft 1.01: Voyage of the Word-Ship** (3D WebGL2 causal deckbuilder with `34,275` Blender 4.5.9 parts, 10 Catmull-Clark smooth-shaded 3D characters, 5 Night-Sea Bosses, Gudu NPC tutor, Victory Chests, 23 spirit cards, and a Dawn Marble Forge, also at https://jiangweiken22-cmd.github.io/tokencraft/), with more games in development.
> 3. **9 zero-API browser AI labs & 28 fault ranges**: From tokenization and self-attention to Micrograd, RLVR, KV-Cache Roofline, AI Unit Margin, and 20-case Agent Eval, plus an offline Build Bench with Code X-Ray and 4 ArkheSim simulations.
> 4. **Real customer validation & collaboration**: 72-hour login-free mobile QR customer receipts, grounded user twins, locked forecasts, 12-persona pricing sandbox, Excalidraw+Yjs whiteboards, and WebRTC voice/screen-share rooms (`capabilities.tts: false`).
>
> Starts locally with zero API keys via `./server/dev-up.sh`. Repository: https://github.com/jiangweiken22-cmd/arkhe-camp. Software, games, labs, and curriculum are free open source; behind the community, our growing team of academic AI/business mentors and investment institution partners provides live 1-on-1 consultations, coaching, and incubation as separate community/paid services.

### 4.3 Product Hunt
- **Tagline (`60 chars`)**: `Open-source AI community with personalized paths & 3D games.`
- **Maker comment**:
  > ArkheCamp (源点少年) is an open-source, bilingual AI learning community built around a simple belief: only genuine interest leads you into a broader world. We created it for non-technical learners, cross-industry founders, youth (`9-18`), and adult builders (`18+`) so technical barriers never stop anyone from understanding AI and building real projects. The platform adapts to each learner's curiosity and mastery with 1,060+ bilingual courses, 9 zero-API browser AI labs, DeepTutor mastery tracking, OpenMAIC 6-scene classrooms, real-world QR customer validation, and a growing library of zero-install interactive learning games (**Transformer Kingdom** 2D + **TokenCraft 1.01** 3D WebGL2 causal deckbuilder with `34,275` Blender 4.5.9 parts, with more on the way). All code, games, labs, and open courses are free under MIT + CC-BY-4.0; behind the community, our expanding team of academic AI/business mentors and investment institution partners offers live consultations, coaching, and venture support as separate community/paid services.

### 4.4 中文开发者社区介绍帖
**标题：** `开源「源点少年 · ArkheCamp」（MIT）：面向非专业开发者、跨行业创业者与青少年的 AI 学习社区，因材施教 + 持续更新的 2D/3D 学习游戏`

**正文要点：**
- **核心理念与面向人群**：只有真正的兴趣，才能带你走向更广阔的世界。ArkheCamp 是面向所有 AI 学习者的开源双语学习社区，重点服务非专业开发者、跨行业创业者与青少年群体（同时向各年龄段成年人开放），不让专业术语与编程门槛挡住探索与创造的脚步。
- **因材施教与个性路径**：围绕每个人的年龄、背景、好奇心与掌握进度灵活匹配：内置 7 大支柱 × 12 大学部共 1,060+ 门结构化双语课程、DeepTutor 动态记忆与前置依赖追踪、学生自由选修自选课与导师定向指派必修/实验课。
- **沉浸式游戏化学习（持续扩充中）**：支持从游戏起步建立 AI 直觉，目前已有两款零安装离线 HTML 原创游戏上线：《Transformer 王国大冒险》（2D 五大世界像素闯关）与《词灵号：玩懂大模型》（`TokenCraft 1.01`，`34,275` 个 Blender 4.5.9 微零件 + 24 射线 BVH AO、10 位 Catmull-Clark 细分平滑着色 3D 角色、5 尊夜海巨兽、三层体积火焰咕嘟分步导学、通关星火宝箱、`01:48` `60fps` 三画幅实机短片与破晓圣殿 `1200x1600` 塔罗卡，独立 Demo：https://jiangweiken22-cmd.github.io/tokencraft/），更多互动学习游戏正在开发。
- **零 API 浏览器实验室与真实商业验证**：
  1. **9 个确定性浏览器 AI 实验室**：分词与温度、自注意力、词向量与 RAG 拒答、慢思考与扩散、Micrograd 自动微分、SFT/DPO/GRPO 后训练与 RLVR、KV-Cache Roofline、AI 单位经济路由与 20 例 Agent 评测；配套 28 个排错靶场、4 个 ArkheSim 仿真沙盒与 5 行规格断网沙盒造物台。
  2. **OpenMAIC 六幕多智能体课堂与开源共创社区**：博士导师与实证/质疑同学六幕互动、课程上传工坊（120 MB MP4/WebM）及 Datawhale 式组队学习营。
  3. **六站真实商业验证与多人协作**：关联 150 条文献的引导式提问（绝不代写）、72 小时免登录手机扫码回执、一对一受访者分身、预测值锁定与 12 人定价沙盘、`Excalidraw + Yjs` 协作白板与 2-4 人 WebRTC 房间（默认关闭自动朗读 `tts: false`）。
- **开源边界与幕后导师及投资机构支持**：软件平台、互动学习游戏、浏览器实验室与开源课程按 `MIT` + `CC-BY-4.0` 免费开源。在社区幕后，我们正在持续搭建由高校及科研背景的 AI 导师、商业导师与投资机构（VC）伙伴组成的支持团队，协作响应需求、辅导项目落地并支持创业成长；一对一咨询、顾问指导、连线与深度孵化属于单独的社区/付费服务。
- **本机启动**：`./server/dev-up.sh`（无需配置 API 密钥即可离线启动；仓库地址：https://github.com/jiangweiken22-cmd/arkhe-camp）。

### 4.5 公众号介绍文章提纲
- **备选标题**：
  1. 《只有真正的兴趣，才能带你走向更广阔的世界：我们开源了面向所有学习者的 AI 社区 ArkheCamp》
  2. 《从 3D 蒸汽轨道飞船到 1,060 门因材施教课程：非技术背景也能轻松动手学 AI 的开源社区》
- **段落结构**：
  1. 初心与人群：AI 每周都在变化，专业门槛不该拦住非专业开发者、跨行业创业者与青少年；只有真正的兴趣，才能带你走向更广阔的世界。
  2. 因材施教的学习体验：1,060+ 双语课程、9 个零 API 浏览器实验室、DeepTutor 动态追踪与自主选课/导师指派如何适配不同起点。
  3. 沉浸式游戏化学习（持续更新）：介绍《Transformer 王国大冒险》与《词灵号：玩懂大模型》（`TokenCraft 1.01`）如何把大模型与 Agent 底层原理变成可玩的 2D/3D 冒险，并预告后续不断加入的新游戏。
  4. 真实商业验证与日常场景：覆盖 Arkhe Youth 混合青少年孵化营、18+ 成人远程学 AI、AI 教育出海、OPC 辅导与跨境咨询，搭配 72h 扫码回执与多人协作白板。
  5. 幕后支持与清晰边界：软件、游戏与课程按 `MIT + CC-BY-4.0` 免费开源；社区幕后的高校 AI/商业导师与投资机构伙伴提供一对一咨询、辅导与孵化作为独立社区/付费服务；衔接 Arkhe 系列项目（[ArkheOS](https://github.com/jiangweiken22-cmd/arkhe-os) -> [ArkheCamp](https://github.com/jiangweiken22-cmd/arkhe-camp) -> [ArkheCoplay](https://github.com/jiangweiken22-cmd/arkhe-coplay)）。

---

## 5. GitHub release notes template

```markdown
## ArkheCamp (源点少年) · Release v1.0.0

### Included modules
- **Hands-on AI and business workbench**: Helps learners study AI fundamentals and foundational business concepts through project work, pairing online coursework with a PhD-led human mentor team for the hybrid Arkhe Youth Incubator Camp and remote 18+ adult learners.
- **40 bilingual lessons and 306 assets (`EN` / `中文`)**: Track A (Ages 9–11, 12 lessons), Track B (Ages 12–15, 16 lessons), and Adult Builder Studio 18+ (12 lessons, birth years `1920–2025`), with concept diagrams, lab links, checklists, and quizzes.
- **4 browser AI labs, sandboxed Build Bench, and fault ranges**: Tokenizer and Softmax, Self-Attention Spotlight, Embedding and RAG refusal gate, Reasoning and Diffusion Denoising; 20 AI domain cards; 5-line spec builder + offline isolated sandbox + Code X-Ray; 26 open (28 on disk) fault ranges and 42 interactive lectures (40 open by default).
- **Six-station business validation**: Socratic tutor (150 research citations, no assignment writing), 5-level skeptical customer simulator, 72-hour login-free mobile QR receipts (`/receipt/:token`), 1-on-1 grounded user twins, locked forecasts (`HTTP 409`), 12-persona pricing sandbox, Business Model Canvas, and personal project portfolio.
- **Multiplayer whiteboard, team rooms, and Mentor Desk**: `Excalidraw + Yjs` whiteboard with 3 templates, Mentor Guide View, and one-click PNG export to Build Bench; 2–4 person WebRTC live voice and screen-share rooms via 6-character invite codes; claim-locked shared mentor queue, in-app `mentor_messages`, and 264-case human-reviewed curriculum audit.

### Product walkthrough videos (`v1.0.0`)
- **Online bilingual video player**: https://jiangweiken22-cmd.github.io/arkhe-camp/
- **English (`07:55`, `1920×1080`, `88 MB`)**:
  - Stream online: https://jiangweiken22-cmd.github.io/arkhe-camp/?lang=en
  - Download 1080p MP4: https://github.com/jiangweiken22-cmd/arkhe-camp/releases/download/v1.0.0/ArkheCamp-Overview-EN.mp4
- **中文 (`07:30`, `1920×1080`, `69 MB`)**:
  - 在线流式观看: https://jiangweiken22-cmd.github.io/arkhe-camp/?lang=zh
  - 下载 1080p MP4: https://github.com/jiangweiken22-cmd/arkhe-camp/releases/download/v1.0.0/ArkheCamp-Overview-ZH.mp4

### Known limitations
- Automatic AI text-to-speech is disabled (`capabilities.tts: false`).
- WebRTC live voice calls and screen sharing are implemented; asynchronous recorded voice notes are not included.
- `28` fault ranges and `42` interactive lectures exist on disk (`26` ranges and `40` lectures open by default; `2` each remain in `reviewed` state for human mentor approval).
- Mentors join student whiteboards via 6-character room invite codes (a direct button on Mentor Desk queue cards is planned).
- Software is MIT open source; consultations, messaging, live calls, and meetings with the human business and AI mentor team are separate paid services.

### Verification summary
- `validate_contracts.py --strict-audit` (`306/306` bilingual assets + `264/264` golden cases)
- `verify_cross_refs.py` (`0` dangling references / `0` orphan assets / `0` track gaps)
- `verify_pb_schema.py` (`21` PocketBase `0.40.6` collections + `12/12` rule checks)
- `tutor`: `npm run typecheck && npm run build && npm test && npm run rsi:iterate` (`264/264` golden + `4/4` CollabHub unit tests + draft audit)
- `web`: `npm run typecheck && npm run build`
- `scan_secrets.py` (`0` leaks across tracked files, `.env.example`, and `deploy/.env.remote.example`)

### Related Arkhe projects
- **ArkheOS (源策)**: https://github.com/jiangweiken22-cmd/arkhe-os
- **ArkheCamp (源点少年)**: https://github.com/jiangweiken22-cmd/arkhe-camp
- **ArkheCoplay (源创)**: https://github.com/jiangweiken22-cmd/arkhe-coplay
```
