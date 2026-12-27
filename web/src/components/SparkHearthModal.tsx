import React, { useEffect, useState } from 'react';
import { IconClose, IconExternal, IconSpark } from '@/components/Icons';

export type SparkHearthChapter = 1 | 2 | 3 | 4 | 5 | 6;
export type SparkHearthMode = SparkHearthChapter | 'clinic' | 'forge' | 'codex';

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
    shortZh: '第1岛 提炼塔',
    shortEn: 'I1 Base Tower',
    titleZh: '第 1 岛 · Transformer 底座与三层提炼塔',
    titleEn: 'Island 1 · Transformer Base & 3-Story Tower',
    conceptZh: '残信切词 · 位置编码 · 自注意力 · 因果遮罩 · FFN/残差 · Softmax 飞行',
    conceptEn: 'Tokens, Position, Self-Attention, Causal Mask, FFN/Residual & Softmax Flight',
  },
  {
    id: 2,
    shortZh: '第2岛 偏好罗盘',
    shortEn: 'I2 SFT & DPO',
    titleZh: '第 2 岛 · SFT/DPO 对齐与双指针偏好罗盘',
    titleEn: 'Island 2 · SFT/DPO Alignment & Preference Compass',
    conceptZh: '对话指令微调 · 正负回答偏好对比 · DPO 对齐边界',
    conceptEn: 'SFT Instruction Format, Chosen/Rejected Pairs & DPO Alignment',
  },
  {
    id: 3,
    shortZh: '第3岛 KV与RAG',
    shortEn: 'I3 KV & RAG',
    titleZh: '第 3 岛 · 透明 KV 记忆水箱与档案飞艇',
    titleEn: 'Island 3 · Transparent KV Tank & RAG Archive Blimp',
    conceptZh: 'KV Cache 显存复用账单 · 开卷切片检索 · 证据防幻觉',
    conceptEn: 'KV-Cache Reuse Ledger, Chunk Retrieval & Grounded Evidence',
  },
  {
    id: 4,
    shortZh: '第4岛 慢思考炉',
    shortEn: 'I4 CoT & RLVR',
    titleZh: '第 4 岛 · 慢思考螺旋副炉与 RLVR',
    titleEn: 'Island 4 · Slow-Thinking Spiral Furnace & RLVR',
    conceptZh: '多步推理链算力预算 · 可验证奖励信号 · 自检纠错',
    conceptEn: 'Chain-of-Thought Budget, Verifiable Rewards & Self-Verification',
  },
  {
    id: 5,
    shortZh: '第5岛 MCP机械臂',
    shortEn: 'I5 MCP & Agents',
    titleZh: '第 5 岛 · 双联 MCP 机械臂、验权盾与多智能体',
    titleEn: 'Island 5 · Twin MCP Arms, Auth Shield & Multi-Agent',
    conceptZh: '结构化工具调用 · 验权锁护栏 · 多智能体职责分离',
    conceptEn: 'Structured Tool Use, Auth-Lock Guardrails & Multi-Agent Separation',
  },
  {
    id: 6,
    shortZh: '第6岛 MoE与蒸馏',
    shortEn: 'I6 MoE & Distill',
    titleZh: '第 6 岛 · 8 瓣 MoE 分流灯塔与伴飞蒸馏徒弟艇',
    titleEn: 'Island 6 · 8-Petal MoE Lighthouse & Distillation Skiff',
    conceptZh: '稀疏专家门控分流 · 负载均衡 · 知识蒸馏伴飞徒弟艇',
    conceptEn: 'Sparse Top-k Expert Routing, Load Balance & Knowledge Distillation',
  },
] as const;

export interface SparkHearthConceptMeta {
  step: string;
  zh: string;
  en: string;
}

export const SPARK_HEARTH_CONCEPTS: readonly SparkHearthConceptMeta[] = [
  { step: '01', zh: '三层提炼塔(Transformer 底座)', en: '3-Story Refinement Tower (Transformer Base)' },
  { step: '02', zh: '双指针偏好罗盘(SFT / DPO)', en: 'Dual-Needle Preference Compass (SFT / DPO)' },
  { step: '03', zh: '透明 KV 水箱与档案飞艇(RAG)', en: 'Transparent KV Tank & Archive Blimp (RAG)' },
  { step: '04', zh: '慢思考螺旋副炉(CoT / RLVR)', en: 'Slow-Thinking Spiral Furnace (CoT / RLVR)' },
  { step: '05', zh: '双联 MCP 机械臂与验权盾(Agents)', en: 'Twin MCP Arms & Auth Shield (Multi-Agent)' },
  { step: '06', zh: '8 瓣 MoE 灯塔与伴飞蒸馏徒弟艇', en: '8-Petal MoE Lighthouse & Distillation Skiff' },
  { step: '07', zh: '夜班盲盒急诊台(?mode=clinic)', en: 'Night-Shift Blind-Box Triage (?mode=clinic)' },
  { step: '08', zh: '5 槽词灵造物台(?mode=forge)', en: '5-Slot TokenCraft Forge (?mode=forge)' },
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
    selectedMode === 'codex'
      ? '&codex=1'
      : selectedMode === 'clinic'
        ? '&mode=clinic'
        : selectedMode === 'forge'
          ? '&mode=forge'
          : `&chapter=${selectedMode}&island=${selectedMode}`;
  const src = `${base}games/spark-hearth.html?lang=${qLang}${modeParam}`;

  const activeChapter = isValidIsland(selectedMode)
    ? SPARK_HEARTH_CHAPTERS[selectedMode - 1]
    : null;

  const subtitleText = activeChapter
    ? isEn
      ? `${activeChapter.titleEn} · ${activeChapter.conceptEn} · 3 Tiers (9-11 / 12-15 / 16+)`
      : `${activeChapter.titleZh} · ${activeChapter.conceptZh} · 同船三档分级`
    : selectedMode === 'clinic'
      ? isEn
        ? 'Night-Shift Blind-Box Triage · Diagnose randomized LLM faults across hallucination, KV memory, RAG & MCP auth'
        : '夜班盲盒急诊台 · 随机抽取大模型故障盲盒，实战排查幻觉、上下文失忆、RAG 脱靶与 MCP 权限故障'
      : selectedMode === 'forge'
        ? isEn
          ? '5-Slot TokenCraft Forge · 30-step fine-tuning curve, editable private RAG rules & auth-locked MCP for Poetry & Appliance Dispatch Agents'
          : '5 槽词灵造物台 · 30 步微调曲线 + 可改写私有 RAG 故障规则 + 带验权锁 MCP 接口，亲手拼装古风作诗机与智能家电排障派单 Agent'
        : isEn
          ? 'Interactive Principle Codex · 6 growable 3D ship organs, 100% offline compute kernel & PyTorch/MCP code views'
          : '原理图鉴 · 6 大可生长 3D 机械器官、100% 离线真计算核与 16+ 档 PyTorch/MCP 代码对照';

  const iframeTitle = activeChapter
    ? isEn
      ? `TokenCraft 3D: ${activeChapter.titleEn}`
      : `词灵号 3D：${activeChapter.titleZh}`
    : selectedMode === 'clinic'
      ? isEn
        ? 'TokenCraft 3D: Night-Shift Blind-Box Triage Clinic'
        : '词灵号 3D：夜班盲盒急诊台'
      : selectedMode === 'forge'
        ? isEn
          ? 'TokenCraft 3D: 5-Slot TokenCraft Forge'
          : '词灵号 3D：5 槽词灵造物台'
        : isEn
          ? 'TokenCraft 3D: Interactive LLM Principle Codex'
          : '词灵号 3D：大模型原理图鉴';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        isEn
          ? 'TokenCraft: Steam-Rail LLM Cruiser 3D Interactive Knowledge Mini-Game'
          : '《词灵号：玩懂大模型》3D 互动知识小游戏'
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
                  ? 'TokenCraft: Steam-Rail LLM Cruiser (3D)'
                  : '词灵号：玩懂大模型 (TokenCraft 3D)'}
              </span>
            </span>
            <span style={{ fontSize: '12px', color: 'var(--ink-2, #52525b)', fontWeight: 600, lineHeight: 1.45 }}>
              {subtitleText}
            </span>
          </div>

          {/* 6 Islands + Night Clinic + 5-Slot Forge + Codex Switcher Pills */}
          <div
            role="tablist"
            aria-label={
              isEn
                ? 'Switch TokenCraft 3D Research Island, Clinic, Forge, or Codex'
                : '切换词灵号 3D 研究岛、急诊台、造物台或原理图鉴'
            }
            style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap' }}
          >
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
                  ? 'Night-Shift Blind-Box Triage (?mode=clinic)'
                  : '夜班盲盒急诊台：盲盒故障排查自测 (?mode=clinic)'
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
              {isEn ? 'Night Clinic' : '夜班急诊台'}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={selectedMode === 'forge'}
              data-testid="sh-modal-forge"
              onClick={() => setSelectedMode('forge')}
              title={
                isEn
                  ? '5-Slot TokenCraft Forge: Assemble Poetry & Smart-Appliance Dispatch Agents (?mode=forge)'
                  : '5 槽词灵造物台：拼装古风作诗机与智能家电排障联动上门派单 Agent (?mode=forge)'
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
              {isEn ? '5-Slot Forge' : '词灵造物台'}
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
