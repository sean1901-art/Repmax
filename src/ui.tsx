import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { C, F, OG } from './theme';
import { Icons } from './icons';

export function Card({ children, style, onPress, pad = 16 }: { children: React.ReactNode; style?: object; onPress?: () => void; pad?: number }) {
  const content = (
    <View style={[s.card, { padding: pad }, style]}>
      {children}
    </View>
  );
  if (onPress) return <TouchableOpacity onPress={onPress} activeOpacity={0.8}>{content}</TouchableOpacity>;
  return content;
}

export function SectionHead({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={s.sectionHead}>
      <Text style={s.sectionTitle}>{title}</Text>
      {action && (
        <TouchableOpacity onPress={onAction} activeOpacity={0.7}>
          <Text style={s.sectionAction}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export function StatTile({ value, unit, label, icon }: { value: number | string; unit?: string; label: string; icon: React.ReactNode }) {
  return (
    <View style={s.statTile}>
      <View style={s.statIcon}>
        {icon}
      </View>
      <View style={s.statValueRow}>
        <Text style={s.statValue}>{value}</Text>
        {unit && <Text style={s.statUnit}>{unit}</Text>}
      </View>
      <Text style={s.statLabel}>{label}</Text>
    </View>
  );
}

export function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={[s.chip, active && s.chipActive]}>
      <Text style={[s.chipText, active && s.chipTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const GROUP_INITIALS: Record<string, string> = {
  Pec: 'PE', Dos: 'DO', 'Épaules': 'ÉP', Jambes: 'JA',
  Bras: 'BR', Triceps: 'TR', Abdos: 'AB',
};

export function GroupBadge({ group, size = 44 }: { group: string; size?: number }) {
  const initials = GROUP_INITIALS[group] ?? group.slice(0, 2).toUpperCase();
  return (
    <View style={[s.badge, { width: size, height: size, borderRadius: size * 0.3 }]}>
      <Text style={[s.badgeText, { fontSize: size * 0.38 }]}>{initials}</Text>
    </View>
  );
}

const BAR_AREA = 68;
const LABEL_H = 16;
const ROW_H = BAR_AREA + LABEL_H + 8; // 92

export function VolumeBars({ bars }: { bars: { d: string; v: number; done: boolean }[] }) {
  return (
    <View style={{ flexDirection: 'row', height: ROW_H, gap: 10, alignItems: 'flex-start' }}>
      {bars.map((b, i) => {
        const barH = Math.max(Math.round(b.v / 100 * BAR_AREA), 4);
        const spacerH = BAR_AREA - barH;
        return (
          <View key={i} style={{ flex: 1, alignItems: 'center' }}>
            <View style={{ height: spacerH }} />
            <View style={{
              width: '100%',
              height: barH,
              borderRadius: 6,
              backgroundColor: b.done ? C.orange : C.surface2,
              borderWidth: b.done ? 0 : 1,
              borderColor: C.line,
            }} />
            <View style={{ height: 8 }} />
            <Text style={{ fontFamily: F.semi, fontSize: 11, height: LABEL_H, color: b.done ? C.dim : C.faint }}>{b.d}</Text>
          </View>
        );
      })}
    </View>
  );
}

export function Ring({ size = 232, stroke = 9, pct = 1, children }: { size?: number; stroke?: number; pct?: number; children?: React.ReactNode }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} style={{ transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} />
        <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.orange} strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)} />
      </Svg>
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} pointerEvents="none">
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          {children}
        </View>
      </View>
    </View>
  );
}

export function OrangeBtn({ label, onPress, style }: { label: string; onPress: () => void; style?: object }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.82} style={style}>
      <LinearGradient colors={OG} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.orangeBtn}>
        <Text style={s.orangeBtnText}>{label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

export function TabBar({ tab, onTab, onStart }: { tab: string; onTab: (t: string) => void; onStart: () => void }) {
  const Item = ({ id, label, icon }: { id: string; label: string; icon: (p: { size: number; color: string }) => React.ReactNode }) => {
    const active = tab === id;
    return (
      <TouchableOpacity onPress={() => onTab(id)} activeOpacity={0.7} style={s.tabItem}>
        {icon({ size: 25, color: active ? C.orange : C.faint })}
        <Text style={[s.tabLabel, { color: active ? C.orange : C.faint }]}>{label}</Text>
      </TouchableOpacity>
    );
  };
  return (
    <View style={s.tabBar} pointerEvents="box-none">
      <Item id="home" label="Accueil" icon={({ size, color }) => <Icons.home size={size} color={color} />} />
      <TouchableOpacity onPress={onStart} activeOpacity={0.82} style={s.tabPlayBtn}>
        <LinearGradient colors={OG} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.tabPlayGrad}>
          <Icons.play size={26} color="#0A0A0B" />
        </LinearGradient>
      </TouchableOpacity>
      <Item id="exercises" label="Exercices" icon={({ size, color }) => <Icons.dumbbell size={size} color={color} />} />
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    backgroundColor: C.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.line,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontFamily: F.bold,
    fontSize: 19,
    letterSpacing: -0.2,
    color: C.text,
  },
  sectionAction: {
    fontFamily: F.semi,
    fontSize: 13.5,
    color: C.orange,
    letterSpacing: 0.1,
  },
  statTile: {
    flex: 1,
    backgroundColor: C.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.line,
    padding: 14,
    paddingTop: 15,
    position: 'relative',
  },
  statIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 3,
    marginTop: 6,
  },
  statValue: {
    fontFamily: F.cXBold,
    fontSize: 34,
    lineHeight: 34,
    color: C.text,
  },
  statUnit: {
    fontFamily: F.cSemi,
    fontSize: 16,
    color: C.dim,
  },
  statLabel: {
    marginTop: 7,
    fontFamily: F.med,
    fontSize: 12.5,
    color: C.dim,
    letterSpacing: 0.1,
  },
  chip: {
    height: 38,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: C.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: C.orange,
    borderColor: 'transparent',
  },
  chipText: {
    fontFamily: F.semi,
    fontSize: 14,
    color: C.dim,
    letterSpacing: 0.05,
  },
  chipTextActive: {
    color: '#0A0A0B',
  },
  badge: {
    backgroundColor: C.surface2,
    borderWidth: 1,
    borderColor: C.line,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  badgeText: {
    fontFamily: F.cBold,
    color: C.dim,
    letterSpacing: 0.4,
  },
  orangeBtn: {
    height: 54,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orangeBtnText: {
    fontFamily: F.bold,
    fontSize: 16.5,
    color: '#0A0A0B',
    letterSpacing: 0.1,
  },
  tabBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 12,
    paddingBottom: 28,
    paddingHorizontal: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 5,
    paddingVertical: 2,
  },
  tabLabel: {
    fontFamily: F.semi,
    fontSize: 10.5,
    letterSpacing: 0.2,
  },
  tabPlayBtn: {
    marginHorizontal: 6,
    marginBottom: 20,
  },
  tabPlayGrad: {
    width: 62,
    height: 62,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: C.orange,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
});
