import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, SAFE, FONT, FS } from '../constants';
import { makeSpring, fadeIn, drawPath } from '../utils/animations';

const COMPONENTS = [
  { label: 'Perception', icon: '👁', angle: -90, color: COLORS.accent },
  { label: 'Memory', icon: '🧠', angle: 0, color: '#a78bfa' },
  { label: 'Planning', icon: '🗺', angle: 90, color: '#f59e0b' },
  { label: 'Tools', icon: '🔧', angle: 180, color: COLORS.success },
];

const toXY = (angle: number, r: number) => ({
  x: Math.cos((angle * Math.PI) / 180) * r,
  y: Math.sin((angle * Math.PI) / 180) * r,
});

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = fadeIn(frame, 0);
  const centerSpring = makeSpring(frame, fps, 10);

  const lineLength = 130;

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
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: 960,
          left: 540,
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)`,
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
          Scene 2
        </div>
        <div
          style={{
            fontSize: FS.headline,
            fontWeight: FONT.weights.bold,
            color: COLORS.text,
            lineHeight: 1.1,
          }}
        >
          The 4 Core{'\n'}Components
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: FS.body,
            color: COLORS.muted,
            lineHeight: 1.5,
          }}
        >
          Every agent is built from these four building blocks working in concert.
        </div>
      </div>

      {/* Hub and spoke diagram */}
      <svg
        width={1080}
        height={700}
        style={{ position: 'absolute', top: 610 }}
        viewBox="0 0 1080 700"
      >
        {COMPONENTS.map((comp, i) => {
          const spoke = toXY(comp.angle, 220);
          const compSpring = makeSpring(frame, fps, 20 + i * 15);
          const lineOffset = drawPath(frame, lineLength, 25 + i * 15, 65 + i * 15);

          return (
            <g key={comp.label}>
              {/* Connecting line */}
              <line
                x1={540}
                y1={350}
                x2={540 + spoke.x}
                y2={350 + spoke.y}
                stroke={comp.color}
                strokeWidth={2}
                strokeDasharray={lineLength}
                strokeDashoffset={lineOffset}
                strokeOpacity={0.6}
              />

              {/* Component box */}
              <g
                transform={`translate(${540 + spoke.x}, ${350 + spoke.y}) scale(${compSpring})`}
              >
                <rect
                  x={-80}
                  y={-45}
                  width={160}
                  height={90}
                  rx={16}
                  fill={`${comp.color}18`}
                  stroke={comp.color}
                  strokeWidth={2}
                />
                <text
                  x={0}
                  y={-10}
                  textAnchor="middle"
                  fontSize={28}
                  fontFamily={FONT.family}
                >
                  {comp.icon}
                </text>
                <text
                  x={0}
                  y={18}
                  textAnchor="middle"
                  fill={comp.color}
                  fontSize={18}
                  fontWeight={FONT.weights.semibold}
                  fontFamily={FONT.family}
                >
                  {comp.label}
                </text>
              </g>
            </g>
          );
        })}

        {/* Center AGENT circle */}
        <g transform={`translate(540, 350) scale(${centerSpring})`}>
          <circle cx={0} cy={0} r={80} fill={COLORS.accentLight} stroke={COLORS.accent} strokeWidth={3} />
          <text
            x={0}
            y={8}
            textAnchor="middle"
            fill={COLORS.accent}
            fontSize={22}
            fontWeight={FONT.weights.bold}
            fontFamily={FONT.family}
            letterSpacing={2}
          >
            AGENT
          </text>
        </g>
      </svg>

      {/* Bottom description */}
      <div
        style={{
          position: 'absolute',
          bottom: SAFE.bottom,
          left: SAFE.side,
          right: SAFE.side,
          opacity: fadeIn(frame, 90),
          fontSize: FS.label,
          color: COLORS.muted,
          textAlign: 'center',
          lineHeight: 1.6,
        }}
      >
        Remove any one component and the agent{' '}
        <span style={{ color: '#f87171', fontWeight: FONT.weights.semibold }}>breaks down</span>.
        Together, they enable autonomous behavior.
      </div>
    </div>
  );
};
