import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { COLORS, SAFE, FONT, FS } from '../constants';
import { makeSpring, fadeIn, countUp } from '../utils/animations';

const STATS = [
  { value: 10, suffix: 'x', label: 'Faster than humans on routine tasks', color: COLORS.accent },
  { value: 24, suffix: '/7', label: 'Available — no sleep, no breaks', color: '#a78bfa' },
  { value: 100, suffix: '%', label: 'Consistent — no bad days', color: COLORS.success },
];

const USE_CASES = [
  { icon: '📧', label: 'Email drafting' },
  { icon: '🔍', label: 'Web research' },
  { icon: '💻', label: 'Code writing' },
  { icon: '📊', label: 'Data analysis' },
  { icon: '🗓', label: 'Scheduling' },
  { icon: '🛒', label: 'Shopping' },
];

const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  x: 60 + (i % 6) * 180,
  speed: 0.4 + (i % 3) * 0.2,
  size: 3 + (i % 4) * 2,
  opacity: 0.15 + (i % 3) * 0.1,
}));

export const Scene5: React.FC = () => {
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
      {/* Drifting particles */}
      {PARTICLES.map((p, i) => {
        const y = ((1920 - ((frame * p.speed * 2 + i * 160) % 1920)) + 1920) % 1920;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: p.x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: COLORS.accent,
              opacity: p.opacity,
            }}
          />
        );
      })}

      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: 400,
          left: 540,
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.accentLight} 0%, transparent 70%)`,
          transform: 'translate(-50%, -50%)',
        }}
      />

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
          The Impact
        </div>
        <div
          style={{
            fontSize: FS.headline,
            fontWeight: FONT.weights.bold,
            color: COLORS.text,
            lineHeight: 1.1,
          }}
        >
          Why This{'\n'}Changes Everything
        </div>
      </div>

      {/* Stats */}
      <div
        style={{
          position: 'absolute',
          top: 460,
          left: SAFE.side,
          right: SAFE.side,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        {STATS.map((stat, i) => {
          const spring = makeSpring(frame, fps, 15 + i * 20);
          const opacity = fadeIn(frame, 15 + i * 20);
          const displayVal = Math.round(countUp(frame, 20 + i * 20, 70 + i * 20, 0, stat.value));

          return (
            <div
              key={stat.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                opacity,
                transform: `scale(${spring})`,
                transformOrigin: 'left center',
                background: `${stat.color}10`,
                border: `1.5px solid ${stat.color}40`,
                borderRadius: 20,
                padding: '20px 28px',
              }}
            >
              <div
                style={{
                  fontSize: FS.stat,
                  fontWeight: FONT.weights.bold,
                  color: stat.color,
                  fontVariantNumeric: 'tabular-nums',
                  minWidth: 160,
                }}
              >
                {displayVal}
                {stat.suffix}
              </div>
              <div
                style={{
                  fontSize: FS.label,
                  color: COLORS.muted,
                  lineHeight: 1.4,
                }}
              >
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Use cases grid */}
      <div
        style={{
          position: 'absolute',
          top: 1020,
          left: SAFE.side,
          right: SAFE.side,
          opacity: fadeIn(frame, 75),
        }}
      >
        <div
          style={{
            fontSize: FS.label,
            color: COLORS.muted,
            marginBottom: 20,
            textTransform: 'uppercase',
            letterSpacing: 3,
          }}
        >
          Already doing this:
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 16,
          }}
        >
          {USE_CASES.map((uc, i) => {
            const ucSpring = makeSpring(frame, fps, 80 + i * 10);
            return (
              <div
                key={uc.label}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 8,
                  background: COLORS.accentLight,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 16,
                  padding: '20px 12px',
                  transform: `scale(${ucSpring})`,
                }}
              >
                <span style={{ fontSize: 36 }}>{uc.icon}</span>
                <span style={{ fontSize: 22, color: COLORS.text, textAlign: 'center' }}>
                  {uc.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div
        style={{
          position: 'absolute',
          bottom: SAFE.bottom,
          left: SAFE.side,
          right: SAFE.side,
          opacity: fadeIn(frame, 130),
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            background: COLORS.accent,
            color: COLORS.text,
            fontSize: FS.body,
            fontWeight: FONT.weights.bold,
            padding: '28px 60px',
            borderRadius: 50,
            letterSpacing: 1,
          }}
        >
          The Agent Era Is Here
        </div>
      </div>
    </div>
  );
};
