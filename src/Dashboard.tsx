import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { C, F, OG } from './theme';
import { DATA } from './data';
import { Icons, RepmaxLogo } from './icons';
import { Card, SectionHead, StatTile, VolumeBars, GroupBadge, OrangeBtn } from './ui';

export default function Dashboard({ onStart, onExercises }: { onStart: () => void; onExercises: () => void }) {
  const { user, today, week, records, recent } = DATA;
  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={s.scroll}
      showsVerticalScrollIndicator={false}
    >
      {/* Brand bar */}
      <View style={s.brandBar}>
        <RepmaxLogo size={30} />
        <View style={s.streakBadge}>
          <Icons.flame size={17} color={C.orange} />
          <Text style={s.streakNum}>{user.streak}</Text>
        </View>
      </View>

      {/* Greeting */}
      <View style={s.greeting}>
        <Text style={s.date}>Lundi 30 juin</Text>
        <Text style={s.name}>Salut, {user.name}</Text>
      </View>

      {/* Hero card */}
      <TouchableOpacity onPress={onStart} activeOpacity={0.9} style={s.heroWrap}>
        <LinearGradient
          colors={['#1C1410', '#141416']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={s.hero}
        >
          {/* Glow */}
          <View style={s.heroGlow} />
          <View>
            {/* Badge */}
            <View style={s.heroBadge}>
              <View style={s.heroDot} />
              <Text style={s.heroBadgeText}>Séance du jour</Text>
            </View>
            <Text style={s.heroName}>{today.name}</Text>
            <Text style={s.heroFocus}>{today.focus}</Text>

            <View style={s.heroMeta}>
              <View style={s.heroMetaItem}>
                <Icons.dumbbell size={16} color={C.dim} />
                <Text style={s.heroMetaText}>{today.exercises} exos</Text>
              </View>
              <View style={s.heroMetaItem}>
                <Icons.clock size={16} color={C.dim} />
                <Text style={s.heroMetaText}>~{today.duration} min</Text>
              </View>
            </View>

            <TouchableOpacity onPress={onStart} activeOpacity={0.82} style={{ marginTop: 20 }}>
              <LinearGradient colors={OG} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.heroBtn}>
                <Icons.play size={19} color="#0A0A0B" />
                <Text style={s.heroBtnText}>Commencer la séance</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {/* Stats semaine */}
      <SectionHead title="Cette semaine" />
      <View style={s.statRow}>
        <StatTile value={week.sessions} unit={`/${week.goal}`} label="Séances" icon={<Icons.check size={17} color={C.orange} />} />
        <StatTile value={week.volume} unit="t" label="Volume levé" icon={<Icons.trend size={17} color={C.dim} />} />
        <StatTile value={Math.round(week.minutes / 60 * 10) / 10} unit="h" label="Sous la barre" icon={<Icons.clock size={17} color={C.dim} />} />
      </View>

      {/* Volume chart */}
      <Card style={{ marginBottom: 26 }} pad={18}>
        <View style={s.chartHead}>
          <Text style={s.chartTitle}>Volume par jour</Text>
          <Text style={s.chartStat}>+14% vs S-1</Text>
        </View>
        <VolumeBars bars={week.bars} />
      </Card>

      {/* Records */}
      <SectionHead title="Records récents" />
      <View style={{ gap: 10, marginBottom: 26 }}>
        {records.map((r, i) => (
          <Card key={i} pad={15}>
            <View style={s.recordRow}>
              <View style={s.trophyBox}>
                <Icons.trophy size={21} color={C.orange} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.recordName}>{r.lift}</Text>
                <Text style={s.recordSub}>Nouveau record perso</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <View style={s.recordValRow}>
                  <Text style={s.recordVal}>{r.value}</Text>
                  <Text style={s.recordUnit}>{r.unit}</Text>
                </View>
                <Text style={s.recordDelta}>{r.delta} kg</Text>
              </View>
            </View>
          </Card>
        ))}
      </View>

      {/* Dernières séances */}
      <SectionHead title="Dernières séances" action="Tout voir" />
      <View style={{ gap: 10 }}>
        {recent.map((ses, i) => (
          <Card key={i} pad={15}>
            <View style={s.recentRow}>
              <GroupBadge group={ses.name === 'Legs' ? 'Jambes' : ses.name === 'Pull' ? 'Dos' : 'Pec'} />
              <View style={{ flex: 1 }}>
                <Text style={s.recentName}>{ses.name}</Text>
                <Text style={s.recentSub}>{ses.focus} · {ses.date}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={s.recentVol}>{ses.volume}</Text>
                <Text style={s.recentSets}>{ses.sets} séries</Text>
              </View>
            </View>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll: {
    padding: 20,
    paddingBottom: 130,
    paddingTop: 10,
  },
  brandBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingTop: 10,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 36,
    paddingHorizontal: 13,
    backgroundColor: C.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.line,
  },
  streakNum: {
    fontFamily: F.cBold,
    fontSize: 17,
    color: C.text,
  },
  greeting: { marginBottom: 22 },
  date: { fontFamily: F.med, fontSize: 14, color: C.dim, letterSpacing: 0.1 },
  name: { fontFamily: F.bold, fontSize: 27, letterSpacing: -0.5, color: C.text, marginTop: 3 },

  heroWrap: { borderRadius: 24, marginBottom: 26, overflow: 'hidden' },
  hero: {
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,106,26,0.22)',
    overflow: 'hidden',
  },
  heroGlow: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,106,26,0.18)',
  },
  heroBadge: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 14 },
  heroDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: C.orange },
  heroBadgeText: {
    fontFamily: F.semi,
    fontSize: 12,
    letterSpacing: 1.7,
    textTransform: 'uppercase',
    color: C.orange,
  },
  heroName: { fontFamily: F.cXBold, fontStyle: 'italic', fontSize: 46, lineHeight: 46, color: C.text, letterSpacing: 0.2 },
  heroFocus: { marginTop: 8, fontFamily: F.med, fontSize: 14.5, color: C.dim },
  heroMeta: { flexDirection: 'row', alignItems: 'center', gap: 18, marginTop: 18 },
  heroMetaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  heroMetaText: { fontFamily: F.semi, fontSize: 13.5, color: C.text },
  heroBtn: {
    height: 54,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    shadowColor: C.orange,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.32,
    shadowRadius: 16,
    elevation: 10,
  },
  heroBtnText: { fontFamily: F.bold, fontSize: 16.5, color: '#0A0A0B', letterSpacing: 0.1 },

  statRow: { flexDirection: 'row', gap: 11, marginBottom: 14 },

  chartHead: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 16 },
  chartTitle: { fontFamily: F.semi, fontSize: 14, color: C.text },
  chartStat: { fontFamily: F.semi, fontSize: 12.5, color: C.orange },

  recordRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  trophyBox: {
    width: 42, height: 42, borderRadius: 12,
    backgroundColor: C.orangeSoft,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  recordName: { fontFamily: F.semi, fontSize: 15, color: C.text },
  recordSub: { fontFamily: F.med, fontSize: 12.5, color: C.dim, marginTop: 2 },
  recordValRow: { flexDirection: 'row', alignItems: 'baseline', gap: 2 },
  recordVal: { fontFamily: F.cBold, fontSize: 24, color: C.text },
  recordUnit: { fontFamily: F.med, fontSize: 14, color: C.dim },
  recordDelta: { fontFamily: F.semi, fontSize: 12, color: C.orange },

  recentRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  recentName: { fontFamily: F.semi, fontSize: 15.5, color: C.text },
  recentSub: { fontFamily: F.med, fontSize: 12.5, color: C.dim, marginTop: 2 },
  recentVol: { fontFamily: F.cBold, fontSize: 19, color: C.text },
  recentSets: { fontFamily: F.med, fontSize: 11.5, color: C.faint },
});
