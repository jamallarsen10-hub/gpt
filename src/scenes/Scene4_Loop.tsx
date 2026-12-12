import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { COLORS, SAFE, FONT, FS } from '../constants';
import { makeSpring, fadeIn } from '../utils/animations';

const NODES = [
  { label: 'THINK', angle: -90, color: COLORS.accent },
  { label: 'ACT', angle: 0, color: '#a78bfa' },
  { label: 'OBSERVE', angle: 90, color: '#f59e0b' },
  { label: 'REPEAT', angle: 180, color: COLORS.success },
];

const toXY = (angle: number, r: number) => ({
  x: Math.cos((angle * Math.PI) / 180) * r,
  y: Math.sin((angle * Math.PI) / 180) * r,
});

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = fadeIn(frame, 0);
  const ringSpring = makeSpring(frame, fps, 10);

  const arcLength = 2 * Math.PI * 200;
  const arcOffset = interpolate(frame, [20, 100], [arcLength, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const markerAngle = interpolate(frame, [30, 170], [-90, 270], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const markerPos = toXY(markerAngle, 200);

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
          Scene 4
        </div>
        <div
          style={{
            fontSize: FS.headline,
            fontWeight: FONT.weights.bold,
            color: COLORS.text,
            lineHeight: 1.1,
          }}
        >
          The Agent{'\n'}Loop
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: FS.body,
            color: COLORS.muted,
            lineHeight: 1.5,
          }}
        >
          Agents don't stop after one step. They loop until the goal is reached.
        </div>
      </div>

      {/* Circular loop diagram */}
      <svg
        width={1080}
        height={700}
        style={{ position: 'absolute', top: 620 }}
        viewBox="0 0 1080 700"
      >
        {/* Ring */}
        <g transform={`translate(540, 350) scale(${ringSpring})`}>
          <circle
            cx={0}
            cy={0}
            r={200}
            fill="none"
            stroke={COLORS.border}
            strokeWidth={3}
            strokeDasharray={arcLength}
            strokeDashoffset={arcOffset}
          />

          {/* Moving marker dot */}
          <circle
            cx={markerPos.x}
            cy={markerPos.y}
            r={14}
            fill={COLORS.accent}
            opacity={interpolate(frame, [30, 50], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          />

          {/* Nodes */}
          {NODES.map((node, i) => {
            const pos = toXY(node.angle, 200);
            const nSpring = makeSpring(frame, fps, 15 + i * 15);
            return (
              <g key={node.label} transform={`translate(${pos.x}, ${pos.y}) scale(${nSpring})`}>
                <circle cx={0} cy={0} r={55} fill={`${node.color}18`} stroke={node.color} strokeWidth={2.5} />
                <text
                  x={0}
                  y={7}
                  textAnchor="middle"
                  fill={node.color}
                  fontSize={17}
                  fontWeight={FONT.weights.bold}
                  fontFamily={FONT.family}
                  letterSpacing={1.5}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      {/* Bottom caption */}
      <div
        style={{
          position: 'absolute',
          bottom: SAFE.bottom,
          left: SAFE.side,
          right: SAFE.side,
          opacity: fadeIn(frame, 110),
          fontSize: FS.label,
          color: COLORS.muted,
          textAlign: 'center',
          lineHeight: 1.6,
        }}
      >
        This is called the{' '}
        <span style={{ color: COLORS.accent, fontWeight: FONT.weights.semibold }}>
          ReAct loop
        </span>{' '}
        — Reason + Act. It's the heartbeat of every modern AI agent.
      </div>
    </div>
  );
};
