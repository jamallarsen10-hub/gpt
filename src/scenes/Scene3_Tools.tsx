import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, SAFE, FONT, FS } from '../constants';
import { makeSpring, fadeIn } from '../utils/animations';

const STEPS = [
  {
    num: '01',
    title: 'Think',
    desc: 'The LLM reasons about the task and decides what tool to use.',
    color: COLORS.accent,
    icon: '💭',
  },
  {
    num: '02',
    title: 'Call Tool',
    desc: 'It calls a function: search the web, run code, query a database.',
    color: '#a78bfa',
    icon: '⚡',
  },
  {
    num: '03',
    title: 'Get Result',
    desc: 'The tool returns data back into the agent\'s context window.',
    color: '#f59e0b',
    icon: '📥',
  },
  {
    num: '04',
    title: 'Reason Again',
    desc: 'Armed with new info, it decides the next step — or finishes.',
    color: COLORS.success,
    icon: '🔄',
  },
];

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = fadeIn(frame, 0);

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        background: COLORS.bg,
        fontFamily: FONT.family,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: SAFE.top,
          left: SAFE.side,
          right: SAFE.side,
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: FONT.weights.semibold,
            color: COLORS.accent,
            letterSpacing: 4,
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          Scene 3
        </div>
        <div
          style={{
            fontSize: FS.headline,
            fontWeight: FONT.weights.bold,
            color: COLORS.text,
            lineHeight: 1.1,
          }}
        >
          How Agents{'\n'}Use Tools
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: FS.body,
            color: COLORS.muted,
            lineHeight: 1.5,
          }}
        >
          Tool use is what separates agents from chatbots. Here's the loop:
        </div>
      </div>

      {/* Step cards */}
      <div
        style={{
          position: 'absolute',
          top: 520,
          left: SAFE.side,
          right: SAFE.side,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        {STEPS.map((step, i) => {
          const spring = makeSpring(frame, fps, 20 + i * 18);
          const opacity = fadeIn(frame, 20 + i * 18);
          const slideX = (1 - spring) * 120;

          return (
            <div
              key={step.num}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                opacity,
                transform: `translateX(${slideX}px)`,
                background: `${step.color}10`,
                border: `1.5px solid ${step.color}40`,
                borderRadius: 20,
                padding: '28px 32px',
              }}
            >
              {/* Step number */}
              <div
                style={{
                  fontSize: 42,
                  fontWeight: FONT.weights.bold,
                  color: step.color,
                  opacity: 0.3,
                  minWidth: 70,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {step.num}
              </div>

              {/* Icon */}
              <div style={{ fontSize: 48, minWidth: 60 }}>{step.icon}</div>

              {/* Text */}
              <div>
                <div
                  style={{
                    fontSize: FS.subheadline,
                    fontWeight: FONT.weights.bold,
                    color: step.color,
                    marginBottom: 8,
                  }}
                >
                  {step.title}
                </div>
                <div
                  style={{
                    fontSize: FS.label,
                    color: COLORS.muted,
                    lineHeight: 1.5,
                  }}
                >
                  {step.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom note */}
      <div
        style={{
          position: 'absolute',
          bottom: SAFE.bottom,
          left: SAFE.side,
          right: SAFE.side,
          opacity: fadeIn(frame, 100),
          fontSize: FS.label,
          color: COLORS.muted,
          textAlign: 'center',
        }}
      >
        This loop runs{' '}
        <span style={{ color: COLORS.accent, fontWeight: FONT.weights.semibold }}>
          dozens of times
        </span>{' '}
        per complex task.
      </div>
    </div>
  );
};
