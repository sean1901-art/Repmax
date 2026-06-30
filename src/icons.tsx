import React from 'react';
import Svg, { Path, Circle, Rect, G, TSpan, Text as SvgText } from 'react-native-svg';
import { C, F } from './theme';

interface IP { size?: number; color?: string; sw?: number; }

function Ic({ d, size = 24, color = C.dim, sw = 2, fill = 'none', children }: IP & { d?: string; fill?: string; children?: React.ReactNode }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      {d ? <Path d={d} /> : children}
    </Svg>
  );
}

export const Icons = {
  home: ({ size = 24, color = C.dim, sw = 2 }: IP) => (
    <Ic size={size} color={color} sw={sw} d="M3 11.5 12 4l9 7.5M5 10v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9" />
  ),
  dumbbell: ({ size = 24, color = C.dim, sw = 2 }: IP) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M6.5 6.5 17.5 17.5" />
      <Path d="M4 8 2.5 9.5 4 11" />
      <Path d="M8 4 6.5 5.5" />
      <Rect x="2.4" y="6.2" width="4" height="6" rx="1" transform="rotate(-45 4.4 9.2)" />
      <Rect x="17.6" y="11.8" width="4" height="6" rx="1" transform="rotate(-45 19.6 14.8)" />
    </Svg>
  ),
  play: ({ size = 24, color = C.orange, sw = 0 }: IP) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
      <Path d="M7 5.5v13a1 1 0 0 0 1.5.87l11-6.5a1 1 0 0 0 0-1.74l-11-6.5A1 1 0 0 0 7 5.5Z" />
    </Svg>
  ),
  search: ({ size = 24, color = C.dim, sw = 2 }: IP) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      <Circle cx="11" cy="11" r="7" />
      <Path d="m20 20-3.2-3.2" />
    </Svg>
  ),
  flame: ({ size = 24, color = C.orange, sw = 2 }: IP) => (
    <Ic size={size} color={color} sw={sw} d="M12 3c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-1 .3-1.8.8-2.5C9.3 9.7 9 11 9 11s-2-1.5-2-4c0 0-2 2.2-2 5a7 7 0 0 0 14 0c0-4.5-4-6-7-9Z" />
  ),
  clock: ({ size = 24, color = C.dim, sw = 2 }: IP) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      <Circle cx="12" cy="12" r="9" />
      <Path d="M12 7v5l3.5 2" />
    </Svg>
  ),
  check: ({ size = 24, color = C.orange, sw = 2.6 }: IP) => (
    <Ic size={size} color={color} sw={sw} d="M4 12.5 9.5 18 20 6" />
  ),
  plus: ({ size = 24, color = C.dim, sw = 2.4 }: IP) => (
    <Ic size={size} color={color} sw={sw} d="M12 5v14M5 12h14" />
  ),
  minus: ({ size = 24, color = C.dim, sw = 2.4 }: IP) => (
    <Ic size={size} color={color} sw={sw} d="M5 12h14" />
  ),
  chevR: ({ size = 24, color = C.dim, sw = 2 }: IP) => (
    <Ic size={size} color={color} sw={sw} d="m9 5 7 7-7 7" />
  ),
  chevD: ({ size = 24, color = C.dim, sw = 2 }: IP) => (
    <Ic size={size} color={color} sw={sw} d="m5 9 7 7 7-7" />
  ),
  close: ({ size = 24, color = C.dim, sw = 2.2 }: IP) => (
    <Ic size={size} color={color} sw={sw} d="M6 6l12 12M18 6 6 18" />
  ),
  trophy: ({ size = 24, color = C.dim, sw = 2 }: IP) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M7 4h10v4a5 5 0 0 1-10 0V4Z" />
      <Path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" />
      <Path d="M12 13v4M9 21h6M10 21l.5-4M14 21l-.5-4" />
    </Svg>
  ),
  trend: ({ size = 24, color = C.dim, sw = 2 }: IP) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M3 17 9 11l4 4 8-8" />
      <Path d="M16 7h5v5" />
    </Svg>
  ),
  star: ({ size = 24, color = C.orange, sw = 0 }: IP) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
      <Path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6.1L12 16.8 6.6 19.6l1.2-6.1L3.3 9.3l6.1-.7z" />
    </Svg>
  ),
  pause: ({ size = 24, color = C.dim, sw = 0 }: IP) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
      <Rect x="6" y="5" width="4" height="14" rx="1.2" />
      <Rect x="14" y="5" width="4" height="14" rx="1.2" />
    </Svg>
  ),
  forward: ({ size = 24, color = C.dim, sw = 0 }: IP) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
      <Path d="M5 5v14l8-7zM14 5v14l8-7z" />
    </Svg>
  ),
};

export function RepmaxLogo({ size = 32, color = C.text }: { size?: number; color?: string }) {
  const ratio = 366 / 116;
  const w = size * ratio;
  return (
    <Svg height={size} width={w} viewBox="0 0 366 116">
      <Path
        d="M46 26 L26 100 L352 100"
        fill="none"
        stroke={C.orange}
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <SvgText
        x="58"
        y="84"
        fontFamily={F.cXBold}
        fontStyle="italic"
        fontWeight="800"
        fontSize="74"
        letterSpacing="0.5"
      >
        <TSpan fill={C.orange}>R</TSpan>
        <TSpan fill={color}>EPMAX</TSpan>
      </SvgText>
    </Svg>
  );
}

export function RepmaxLockup({ scale = 1, color = C.text }: { scale?: number; color?: string }) {
  return (
    <G>
      <RepmaxLogo size={54 * scale} color={color} />
    </G>
  );
}
