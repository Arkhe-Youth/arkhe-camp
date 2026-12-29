import React, { useEffect, useState } from 'react';
import { IconClose, IconExternal, IconSpark } from '@/components/Icons';

export type SparkHearthChapter = 1 | 2 | 3 | 4 | 5 | 6;
export type SparkHearthMode =
  | SparkHearthChapter
  | 'campaign'
  | 'studio'
  | 'clinic'
  | 'forge'
  | 'codex';

export interface SparkHearthChapterMeta {
  id: SparkHearthChapter;
  shortZh: string;
  shortEn: string;
  titleZh: string;
  titleEn: string;
  conceptZh: string;
  conceptEn: string;
}

export const SPARK_HEARTH_CHAPTERS: readonly SparkHearthChapterMeta[] = [
  {
    id: 1,
    shortZh: '第1岛 草海信驿',
    shortEn: 'I1 Windmill Relay',
    titleZh: '第 1 岛 · 高山草海信驿（老邮差 · 蒸汽炉心）',
    titleEn: 'Island 1 · Windmill Relay (Postman · Steam Core)',
    conceptZh: '咕嘟分步导学 · 6 座编号词屋 · 自注意力与核采样概率偏航',
    conceptEn: 'Gudu Guided Clues, 6 Word-Cottages, Self-Attention & Unblocked Top-p Sampling',
  },
  {
    id: 2,
    shortZh: '第2岛 真话灯塔',
    shortEn: 'I2 Lighthouses',
    titleZh: '第 2 岛 · 双生偏好灯塔（观星学者 · 诚实星罗盘）',
    titleEn: 'Island 2 · Twin Lighthouses (Stargazer · DPO Compass)',
    conceptZh: 'SFT 对话示范 · 正负偏好对比 · KL 系数校准 DPO 对齐',
    conceptEn: 'SFT Demonstrations, Preference Pairs & KL-Regularized DPO Alignment',
  },
  {
    id: 3,
    shortZh: '第3岛 水上书院',
    shortEn: 'I3 Water Library',
    titleZh: '第 3 岛 · 威尼斯水上藏书院（馆长 · KV 舱与飞艇）',
    titleEn: 'Island 3 · Water Library (Curator · KV Tank & RAG)',
    conceptZh: '查书飞艇证据检索 · KV Cache 复用加速 · 跨岛能量返还',
    conceptEn: 'RAG Airship Grounded Retrieval, KV-Cache Reuse & Cross-Island Energy Refund',
  },
  {
    id: 4,
    shortZh: '第4岛 哥特钟塔',
    shortEn: 'I4 Clocktower',
    titleZh: '第 4 岛 · 哥特八角大钟塔（钟表匠 · 推理副炉）',
    titleEn: 'Island 4 · Gothic Clocktower (Clockmaker · Reasoning Coil)',
    conceptZh: '三环浑天仪多步推理算力 · 山顶洪钟逐行验算（RLVR）',
    conceptEn: '3-Ring Armillary Chain-of-Thought Compute & Summit Bell Step Verifier (RLVR)',
  },
  {
    id: 5,
    shortZh: '第5岛 把关船坞',
    shortEn: 'I5 Dry Dock',
    titleZh: '第 5 岛 · 百工干船坞（港务长 · 把关机械臂）',
    titleEn: 'Island 5 · Dry Dock Gantry (Harbormaster · MCP Arms)',
    conceptZh: '六角验权闸双人复核 · 缺证先问 · 100 分安全拒派拦截',
    conceptEn: 'Hex Auth Gate Two-Person Review, Ask-First Guardrails & Safe Abstention',
  },
  {
    id: 6,
    shortZh: '第6岛 水晶星港',
    shortEn: 'I6 Crystal Port',
    titleZh: '第 6 岛 · 八座水晶分工亭（炼金师 · 分流灯塔）',
    titleEn: 'Island 6 · Crystal Pavilions (Alchemist · MoE Beacon)',
    conceptZh: '稀疏 Top-k 混合专家均衡路由 · 徒弟小船软标签蒸馏',
    conceptEn: 'Sparse Top-k Expert Routing Balance & Apprentice Skiff Soft-Target Distillation',
  },
] as const;

export interface SparkHearthConceptMeta {
  step: string;
  zh: string;
  en: string;
}

export const SPARK_HEARTH_CONCEPTS: readonly SparkHearthConceptMeta[] = [
  { step: '01', zh: '6 座词屋与蒸汽炉心（Transformer 底座）', en: '6 Word-Cottages & Steam Core (Transformer Base)' },
  { step: '02', zh: '双生偏好灯塔与星罗盘（SFT / DPO）', en: 'Twin Lighthouses & Compass (SFT / DPO)' },
  { step: '03', zh: '水上藏书院、KV 舱与查书飞艇（RAG）', en: 'Water Library, KV Tank & RAG Airship' },
  { step: '04', zh: '哥特钟塔与三环浑天仪（CoT / RLVR）', en: 'Gothic Clocktower & Armillary (CoT / RLVR)' },
  { step: '05', zh: '干船坞六角验权闸与把关臂（MCP）', en: 'Dry Dock Hex Auth Gate & MCP Arms' },
  { step: '06', zh: '八座水晶亭与徒弟小船（MoE / 蒸馏）', en: '8 Crystal Pavilions & Skiff (MoE / Distillation)' },
  { step: '07', zh: '夜海风暴古剧场 5 尊巨兽（?mode=clinic）', en: 'Night-Sea 5-Boss Amphitheater (?mode=clinic)' },
  { step: '08', zh: '破晓大理石圣殿与命定塔罗（?mode=forge）', en: 'Dawn Marble Forge & Tarot (?mode=forge)' },
] as const;

export interface SparkHearthModalProps {
  open: boolean;
  initialChapter?: SparkHearthChapter;
  initialMode?: SparkHearthMode;
  initialCodex?: boolean;
  lang: 'zh' | 'en' | 'zh-CN';
  onClose: () => void;
}

function isValidIsland(value: unknown): value is SparkHearthChapter {
  return (
    value === 1 ||
    value === 2 ||
    value === 3 ||
    value === 4 ||
    value === 5 ||
    value === 6
  );
}

function resolveInitialMode(
  initialChapter?: SparkHearthChapter,
  initialCodex?: boolean,
  initialMode?: SparkHearthMode,
): SparkHearthMode {
  if (
    initialMode === 'campaign' ||
    initialMode === 'studio' ||
    initialMode === 'clinic' ||
    initialMode === 'forge' ||
    initialMode === 'codex' ||
    isValidIsland(initialMode)
  ) {
    return initialMode;
  }
  if (initialCodex) return 'codex';
  if (isValidIsland(initialChapter)) {
    return initialChapter;
  }
  return 1;
}

export const SparkHearthModal: React.FC<SparkHearthModalProps> = ({
  open,
  initialChapter,
  initialMode,
  initialCodex,
  lang,
  onClose,
}) => {
  const isEn = lang === 'en';
  const [selectedMode, setSelectedMode] = useState<SparkHearthMode>(() =>
    resolveInitialMode(initialChapter, initialCodex, initialMode),
  );

  useEffect(() => {
    if (open) {
      setSelectedMode(resolveInitialMode(initialChapter, initialCodex, initialMode));
    }
  }, [open, initialChapter, initialCodex, initialMode]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const qLang = isEn ? 'en' : 'zh-CN';
  const modeParam =
    selectedMode === 'campaign'
      ? '&campaign=1'
      : selectedMode === 'studio'
        ? '&studio=1'
        : selectedMode === 'codex'
          ? '&codex=1'
          : selectedMode === 'clinic'
            ? '&mode=clinic'
            : selectedMode === 'forge'
              ? '&mode=forge'
              : `&campaign=0&island=${selectedMode}`;
  const src = `${base}games/tokencraft.html?lang=${qLang}${modeParam}`;

  const activeChapter = isValidIsland(selectedMode)
    ? SPARK_HEARTH_CHAPTERS[selectedMode - 1]
    : null;

  const subtitleText = activeChapter
    ? isEn
      ? `${activeChapter.titleEn} · ${activeChapter.conceptEn} · 142 Open 3D Models & 34,275+ Parts`
      : `${activeChapter.titleZh} · ${activeChapter.conceptZh} · 142 套开源 3D 模型与 34,275+ 部件`
    : selectedMode === 'campaign'
      ? isEn
        ? '12-Chapter Voiced Campaign · 48 Encounters, 30 Fantasy Characters, 168 Voice Lines, 6 Families of 3D Contraptions & 12 Boss Exams'
        : '12 章有声角色闯关航线 · 48 场交互关卡、30 位奇幻群像、168 条情感配音、6 类 3D 交互机关与 12 尊守关 Boss'
      : selectedMode === 'studio'
        ? isEn
          ? 'Graduation Personal Mini-Model Toy Studio · Mix Corpora, 30-Step Dual Loss Curves, Live Chat & MoE Router X-Ray'
          : '毕业专属迷你大模型玩具工坊 · 自由混搭语料、30 步双线损失曲线、现场试聊与分词注意力专家路由透视'
      : selectedMode === 'clinic'
        ? isEn
          ? 'Night-Sea Storm Amphitheater · 2-3 turn unseen-holdout duels against 5 articulated Night-Sea Bosses (3,273 parts)'
          : '夜海风暴古剧场 · 迎战 5 尊多关节失控巨兽（3,273 零件）的 2-3 回合未见新工单盲测对决'
        : selectedMode === 'forge'
          ? isEn
            ? 'Dawn Marble Forge · Master Blacksmith, 5-slot agent builder, 30-step loss curve, private RAG/MCP & 1200x1600 Tarot PNG'
            : '破晓大理石圣殿 · 锻造宗师、5 槽造物铁砧、30 步微调曲线、私有 RAG/MCP 与 1200x1600 命定塔罗收藏卡'
          : isEn
            ? '8-Station Core LLM Codex · 142 open 3D models, 30 characters, 8D causal kernel & PyTorch/MCP code views'
            : '8 站基础原理图鉴 · 142 套开源 3D 模型、30 位角色群像、8 维离线因果计算核与 PyTorch/MCP 代码对照';

  const iframeTitle = activeChapter
    ? isEn
      ? `TokenCraft 1.01: ${activeChapter.titleEn}`
      : `词灵号 1.01：${activeChapter.titleZh}`
    : selectedMode === 'campaign'
      ? isEn
        ? 'TokenCraft 1.01: 12-Chapter Voiced LLM Campaign'
        : '词灵号 1.01：12 章有声角色闯关航线'
      : selectedMode === 'studio'
        ? isEn
          ? 'TokenCraft 1.01: Personal Mini-Model Toy Studio'
          : '词灵号 1.01：毕业专属迷你大模型玩具工坊'
      : selectedMode === 'clinic'
        ? isEn
          ? 'TokenCraft 1.01: Night-Sea Storm Amphitheater 5-Boss Duels'
          : '词灵号 1.01：夜海风暴古剧场五兽对决'
        : selectedMode === 'forge'
          ? isEn
            ? 'TokenCraft 1.01: Dawn Marble Forge & Destined Tarot Studio'
            : '词灵号 1.01：破晓大理石圣殿与命定塔罗'
          : isEn
            ? 'TokenCraft 1.01: 8-Station Core LLM Codex'
            : '词灵号 1.01：8 站基础原理图鉴';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        isEn
          ? 'TokenCraft 1.01: Voyage of the Word-Ship 3D Interactive Learning Game'
          : '《词灵号：玩懂大模型》（TokenCraft 1.01）3D 互动知识小游戏'
      }
      data-testid="spark-hearth-modal"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 130,
        background: 'rgba(24, 24, 27, 0.58)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '14px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(1220px, 100%)',
          maxHeight: '94vh',
          background: 'var(--surface, #ffffff)',
          border: '1px solid var(--rule-2, #cdc5b7)',
          borderRadius: 'var(--r-card, 14px)',
          boxShadow: '0 24px 64px -12px rgba(24, 24, 27, 0.34)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Top Control Bar */}
        <div
          style={{
            padding: '10px 14px',
            background: 'var(--paper, #faf8f5)',
            borderBottom: '1px solid var(--rule, #e6e0d5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', flex: '1 1 340px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '4px 10px',
                borderRadius: '999px',
                background: '#fff7ed',
                border: '1px solid #f0b97a',
                color: '#9a3412',
                fontSize: '12px',
                fontWeight: 800,
                flexShrink: 0,
              }}
            >
              <IconSpark size={13} />
              <span>
                {isEn
                  ? 'TokenCraft 1.01: Voyage of the Word-Ship (3D)'
                  : '词灵号：玩懂大模型 (TokenCraft 1.01)'}
              </span>
            </span>
            <span style={{ fontSize: '12px', color: 'var(--ink-2, #52525b)', fontWeight: 600, lineHeight: 1.45 }}>
              {subtitleText}
            </span>
          </div>

          {/* 12-Chapter Campaign + Mini-Model Studio + 6 Islands + Night Clinic + Forge + Codex Switcher Pills */}
          <div
            role="tablist"
            aria-label={
              isEn
                ? 'Switch TokenCraft 3D 12-Chapter Campaign, Mini-Model Studio, Research Island, Clinic, Forge, or Codex'
                : '切换词灵号 3D 12章有声航线、模型工坊、研究岛、急诊台、造物台或原理图鉴'
            }
            style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap' }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedMode === 'campaign'}
              data-testid="sh-modal-campaign"
              onClick={() => setSelectedMode('campaign')}
              title={
                isEn
                  ? '12-Chapter Voiced Campaign: 48 Encounters, 30 Characters & 6 Families of 3D Contraptions (?campaign=1)'
                  : '12 章有声角色闯关航线：48 场交互关卡、30 位奇幻群像与 6 类 3D 交互机关 (?campaign=1)'
              }
              style={{
                padding: '4px 9px',
                borderRadius: '999px',
                border:
                  selectedMode === 'campaign'
                    ? '1px solid #c2410c'
                    : '1px solid #fdba74',
                background: selectedMode === 'campaign' ? '#c2410c' : '#fff7ed',
                color: selectedMode === 'campaign' ? '#ffffff' : '#9a3412',
                fontSize: '11.5px',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              {isEn ? '12 Chapters' : '12章航线'}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={selectedMode === 'studio'}
              data-testid="sh-modal-studio"
              onClick={() => setSelectedMode('studio')}
              title={
                isEn
                  ? 'Personal Mini-Model Toy Studio: 30-Step Dual Loss Curves & Live Chat X-Ray (?studio=1)'
                  : '毕业专属迷你大模型玩具工坊：30 步双线损失曲线与现场试聊透视 (?studio=1)'
              }
              style={{
                padding: '4px 9px',
                borderRadius: '999px',
                border:
                  selectedMode === 'studio'
                    ? '1px solid #6d28d9'
                    : '1px solid #ddd6fe',
                background: selectedMode === 'studio' ? '#6d28d9' : '#f5f3ff',
                color: selectedMode === 'studio' ? '#ffffff' : '#5b21b6',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {isEn ? 'Model Toy' : '模型工坊'}
            </button>

            {SPARK_HEARTH_CHAPTERS.map((chapter) => {
              const isActive = selectedMode === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`sh-modal-chapter-${chapter.id}`}
                  onClick={() => setSelectedMode(chapter.id)}
                  title={isEn ? chapter.conceptEn : chapter.conceptZh}
                  style={{
                    padding: '4px 9px',
                    borderRadius: '999px',
                    border: isActive
                      ? '1px solid #b45309'
                      : '1px solid var(--rule-2, #cdc5b7)',
                    background: isActive ? '#b45309' : 'var(--surface, #ffffff)',
                    color: isActive ? '#ffffff' : 'var(--ink-2, #52525b)',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {isEn ? chapter.shortEn : chapter.shortZh}
                </button>
              );
            })}

            <button
              type="button"
              role="tab"
              aria-selected={selectedMode === 'clinic'}
              data-testid="sh-modal-clinic"
              onClick={() => setSelectedMode('clinic')}
              title={
                isEn
                  ? 'Night-Sea Storm Amphitheater: 5 Boss Holdout Duels (?mode=clinic)'
                  : '夜海风暴古剧场：5 尊失控巨兽未见样本盲测对决 (?mode=clinic)'
              }
              style={{
                padding: '4px 9px',
                borderRadius: '999px',
                border:
                  selectedMode === 'clinic'
                    ? '1px solid #0f766e'
                    : '1px solid #99f6e4',
                background: selectedMode === 'clinic' ? '#0f766e' : '#f0fdfa',
                color: selectedMode === 'clinic' ? '#ffffff' : '#0f766e',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {isEn ? '5 Bosses' : '五兽剧场'}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={selectedMode === 'forge'}
              data-testid="sh-modal-forge"
              onClick={() => setSelectedMode('forge')}
              title={
                isEn
                  ? 'Dawn Marble Forge: Master Blacksmith, 5-Slot Agent & 1200x1600 Tarot (?mode=forge)'
                  : '破晓大理石圣殿：锻造宗师、5 槽造物与 1200x1600 命定塔罗 (?mode=forge)'
              }
              style={{
                padding: '4px 9px',
                borderRadius: '999px',
                border:
                  selectedMode === 'forge'
                    ? '1px solid #7c2d12'
                    : '1px solid #fdba74',
                background: selectedMode === 'forge' ? '#7c2d12' : '#fff7ed',
                color: selectedMode === 'forge' ? '#ffffff' : '#9a3412',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {isEn ? 'Dawn Forge' : '破晓圣殿'}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={selectedMode === 'codex'}
              data-testid="sh-modal-codex"
              onClick={() => setSelectedMode('codex')}
              title={
                isEn
                  ? 'Open the full TokenCraft LLM Principle Codex (?codex=1)'
                  : '打开词灵号大模型原理图鉴 (?codex=1)'
              }
              style={{
                padding: '4px 9px',
                borderRadius: '999px',
                border:
                  selectedMode === 'codex'
                    ? '1px solid var(--ink, #18181b)'
                    : '1px solid #ecc69b',
                background:
                  selectedMode === 'codex' ? 'var(--ink, #18181b)' : '#fffbeb',
                color: selectedMode === 'codex' ? '#ffffff' : '#92400e',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {isEn ? 'Codex' : '原理图鉴'}
            </button>
          </div>

          {/* External Fullscreen & Close */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="sh-modal-fullscreen-link"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 11px',
                borderRadius: 'var(--r-btn, 10px)',
                border: '1px solid var(--rule-2, #cdc5b7)',
                background: 'var(--surface, #ffffff)',
                color: 'var(--ink, #18181b)',
                fontSize: '12.5px',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              <IconExternal size={13} />
              <span>{isEn ? 'Open Fullscreen' : '新窗口全屏打开'}</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              data-testid="sh-modal-close-btn"
              aria-label={isEn ? 'Close TokenCraft 3D' : '关闭词灵号 3D'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 11px',
                borderRadius: 'var(--r-btn, 10px)',
                border: '1px solid var(--rule-2, #cdc5b7)',
                background: 'var(--surface, #ffffff)',
                color: 'var(--ink, #18181b)',
                fontSize: '12.5px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <IconClose size={14} />
              <span>{isEn ? 'Close' : '关闭'}</span>
            </button>
          </div>
        </div>

        {/* Responsive Embedded 3D Game Frame */}
        <div style={{ background: '#0b1120', flex: '1 1 auto' }}>
          <iframe
            key={src}
            src={src}
            title={iframeTitle}
            data-testid="spark-hearth-iframe"
            style={{
              width: '100%',
              height: 'min(78vh, 720px)',
              border: 0,
              display: 'block',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default SparkHearthModal;
