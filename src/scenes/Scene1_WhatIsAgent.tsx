import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, SAFE, FONT, FS } from '../constants';
import { makeSpring, fadeIn, drawPath } from '../utils/animations';

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = fadeIn(frame, 0);
  const subtitleOpacity = fadeIn(frame, 15);

  const inputSpring = makeSpring(frame, fps, 20);
  const brainSpring = makeSpring(frame, fps, 40);
  const actionSpring = makeSpring(frame, fps, 60);

  const arrow1Length = 80;
  const arrow2Length = 80;
  const arrow1Offset = drawPath(frame, arrow1Length, 50, 90);
  const arrow2Offset = drawPath(frame, arrow2Length, 70, 110);

  const pulseScale = 1 + 0.08 * Math.sin((frame / fps) * Math.PI * 2);

  const nodes = [
    { label: 'INPUT', x: 180, delay: 20, spring: inputSpring, color: COLORS.muted },
    { label: 'BRAIN', x: 540, delay: 40, spring: brainSpring, color: COLORS.accent },
    { label: 'ACTION', x: 900, delay: 60, spring: actionSpring, color: COLORS.success },
  ];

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
          top: 700,
          left: 540,
          width: 600,
          height: 600,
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
          How AI Agents Work
        </div>
        <div
          style={{
            fontSize: FS.headline,
            fontWeight: FONT.weights.bold,
            color: COLORS.text,
            lineHeight: 1.1,
          }}
        >
          What is an{'\n'}AI Agent?
        </div>
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: 'absolute',
          top: 460,
          left: SAFE.side,
          right: SAFE.side,
          opacity: subtitleOpacity,
          fontSize: FS.body,
          color: COLORS.muted,
          lineHeight: 1.5,
        }}
      >
        A system that perceives its environment, reasons about it, and takes actions to achieve a goal.
      </div>

      {/* Node diagram */}
      <svg
        width={1080}
        height={500}
        style={{ position: 'absolute', top: 680 }}
        viewBox="0 0 1080 500"
      >
        {/* Arrow 1: INPUT → BRAIN */}
        <line
          x1={260}
          y1={250}
          x2={460}
          y2={250}
          stroke={COLORS.accent}
          strokeWidth={3}
          strokeDasharray={arrow1Length}
          strokeDashoffset={arrow1Offset}
          strokeLinecap="round"
        />
        <polygon
          points={`${460},240 ${480},250 ${460},260`}
          fill={COLORS.accent}
          opacity={1 - arrow1Offset / arrow1Length}
        />

        {/* Arrow 2: BRAIN → ACTION */}
        <line
          x1={620}
          y1={250}
          x2={820}
          y2={250}
          stroke={COLORS.success}
          strokeWidth={3}
          strokeDasharray={arrow2Length}
          strokeDashoffset={arrow2Offset}
          strokeLinecap="round"
        />
        <polygon
          points={`${820},240 ${840},250 ${820},260`}
          fill={COLORS.success}
          opacity={1 - arrow2Offset / arrow2Length}
        />

        {/* Nodes */}
        {nodes.map((node, i) => (
          <g
            key={node.label}
            transform={`translate(${node.x}, 250) scale(${node.spring})`}
          >
            <circle
              cx={0}
              cy={0}
              r={i === 1 ? 70 * (node.label === 'BRAIN' ? pulseScale : 1) : 60}
              fill={
                i === 1
                  ? COLORS.accentLight
                  : i === 2
                  ? COLORS.successLight
                  : 'rgba(255,255,255,0.05)'
              }
              stroke={node.color}
              strokeWidth={i === 1 ? 3 : 2}
            />
            <text
              x={0}
              y={8}
              textAnchor="middle"
              fill={node.color}
              fontSize={i === 1 ? 20 : 18}
              fontWeight={FONT.weights.bold}
              fontFamily={FONT.family}
              letterSpacing={2}
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>

      {/* Bottom caption */}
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
        Unlike chatbots, agents{' '}
        <span style={{ color: COLORS.accent, fontWeight: FONT.weights.semibold }}>
          act autonomously
        </span>{' '}
        — using tools, memory, and reasoning loops.
      </div>
    </div>
  );
};
