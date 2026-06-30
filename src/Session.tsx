import { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { C, F, OG } from './theme';
import { DATA, SessionExerciseState, SessionSet } from './data';
import { Icons, RepmaxLogo } from './icons';
import { GroupBadge, Ring } from './ui';

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : String(n).replace('.', ','));
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function Stepper({ value, suffix, step, onChange }: { value: number; suffix?: string; step: number; onChange: (d: number) => void }) {
  return (
    <View style={s.stepper}>
      <TouchableOpacity onPress={() => onChange(-step)} activeOpacity={0.7} style={s.stepBtn}>
        <Icons.minus size={16} color={C.dim} />
      </TouchableOpacity>
      <View style={s.stepVal}>
        <Text style={s.stepValText}>
          {fmt(value)}{suffix ? <Text style={s.stepSuffix}> {suffix}</Text> : null}
        </Text>
      </View>
      <TouchableOpacity onPress={() => onChange(step)} activeOpacity={0.7} style={s.stepBtn}>
        <Icons.plus size={16} color={C.dim} />
      </TouchableOpacity>
    </View>
  );
}

function SetRow({ idx, set, status, onWeight, onReps, onValidate, onUndo }: {
  idx: number;
  set: SessionSet;
  status: 'active' | 'done' | 'upcoming';
  onWeight: (d: number) => void;
  onReps: (d: number) => void;
  onValidate: () => void;
  onUndo: () => void;
}) {
  const active = status === 'active';
  const done = status === 'done';
  return (
    <View style={[
      s.setRow,
      active && s.setRowActive,
      done && s.setRowDone,
      !active && !done && s.setRowUpcoming,
    ]}>
      <View style={[s.setNum, done && s.setNumDone]}>
        <Text style={[s.setNumText, done && { color: C.orange }, active && { color: C.text }]}>{idx + 1}</Text>
      </View>

      {active ? (
        <>
          <Stepper value={set.weight} suffix="kg" step={2.5} onChange={onWeight} />
          <Stepper value={set.reps} step={1} onChange={onReps} />
          <TouchableOpacity onPress={onValidate} activeOpacity={0.82} style={s.validateBtn}>
            <LinearGradient colors={OG} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.validateGrad}>
              <Icons.check size={22} color="#0A0A0B" />
            </LinearGradient>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={s.setPrev}>{set.prev}</Text>
          <View style={s.setVals}>
            <Text style={[s.setVal, done && { color: C.text }]}>{fmt(set.weight)}<Text style={s.setValUnit}> kg</Text></Text>
            <Text style={[s.setVal, done && { color: C.text }]}>{set.reps}<Text style={s.setValUnit}> rep</Text></Text>
          </View>
          <TouchableOpacity
            onPress={done ? onUndo : undefined}
            activeOpacity={done ? 0.7 : 1}
            style={[s.setCheck, done && s.setCheckDone]}
          >
            {done && <Icons.check size={17} color="#0A0A0B" />}
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

function RestTimer({ total, remaining, nextLabel, onAdd, onSkip }: {
  total: number; remaining: number; nextLabel: string | null;
  onAdd: (d: number) => void; onSkip: () => void;
}) {
  const pct = total > 0 ? remaining / total : 0;
  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} pointerEvents="box-none">
      <View style={s.restOverlay} />
      <View style={s.restSheet}>
        <View style={s.restHandle} />
        <Text style={s.restTitle}>Repos</Text>
        <View style={{ alignItems: 'center', marginBottom: 26 }}>
          <Ring size={216} stroke={10} pct={pct}>
            <Text style={s.restTime}>{mmss(remaining)}</Text>
            <Text style={s.restTotal}>sur {mmss(total)}</Text>
          </Ring>
        </View>
        {nextLabel && (
          <Text style={s.restNext}>Ensuite · <Text style={{ color: C.text, fontFamily: F.semi }}>{nextLabel}</Text></Text>
        )}
        <View style={s.restBtns}>
          <TouchableOpacity onPress={() => onAdd(-15)} activeOpacity={0.7} style={s.restBtn}>
            <Text style={s.restBtnText}>−15 s</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onAdd(15)} activeOpacity={0.7} style={s.restBtn}>
            <Text style={s.restBtnText}>+15 s</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onSkip} activeOpacity={0.82} style={[s.restBtn, s.restBtnSkip]}>
            <Text style={[s.restBtnText, { color: '#0A0A0B', fontFamily: F.bold }]}>Passer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function Session({ onClose }: { onClose: () => void }) {
  const initExs = (): SessionExerciseState[] =>
    DATA.session.exercises.map(ex => ({
      ...ex,
      sets: ex.sets.map(s => ({ ...s, done: false })),
    }));

  const [exs, setExs] = useState(initExs);
  const [ei, setEi] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [rest, setRest] = useState<{ total: number; remaining: number; nextLabel: string | null } | null>(null);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!rest) return;
    if (rest.remaining <= 0) { setRest(null); return; }
    const t = setTimeout(() => setRest(r => r ? { ...r, remaining: r.remaining - 1 } : null), 1000);
    return () => clearTimeout(t);
  }, [rest]);

  const ex = exs[ei];
  const activeIdx = ex.sets.findIndex(s => !s.done);
  const totalSets = exs.reduce((a, e) => a + e.sets.length, 0);
  const doneSets = exs.reduce((a, e) => a + e.sets.filter(s => s.done).length, 0);
  const pct = doneSets / totalSets;

  const patchSet = (i: number, patch: Partial<SessionSet>) =>
    setExs(prev => prev.map((e, j) => j !== ei ? e : {
      ...e,
      sets: e.sets.map((s, k) => k !== i ? s : { ...s, ...patch }),
    }));

  const validate = (i: number) => {
    patchSet(i, { done: true });
    const nextLabel = i < ex.sets.length - 1
      ? `${ex.name} · série ${i + 2}`
      : exs[ei + 1]?.name ?? null;
    const total = Math.max(15, Math.round(ex.rest / 5) * 5);
    setRest({ total, remaining: total, nextLabel });
  };

  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} pointerEvents="box-none">
      <View style={s.screen} pointerEvents="box-none">
        {/* Header */}
        <View style={s.header}>
          <TouchableOpacity onPress={() => setConfirm(true)} activeOpacity={0.7} style={s.closeBtn}>
            <Icons.chevD size={22} color={C.dim} />
          </TouchableOpacity>
          <View style={{ alignItems: 'center' }}>
            <Text style={s.sessionName}>{DATA.session.name}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2 }}>
              <Icons.clock size={13} color={C.orange} />
              <Text style={s.elapsed}>{mmss(elapsed)}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => setConfirm(true)} activeOpacity={0.7} style={s.finishBtn}>
            <Text style={s.finishBtnText}>Terminer</Text>
          </TouchableOpacity>
        </View>

        {/* Progress bar */}
        <View style={s.progressWrap}>
          <View style={s.progressTrack}>
            <View style={[s.progressFill, { width: `${pct * 100}%` }]} />
          </View>
          <Text style={s.progressCount}>{doneSets}/{totalSets}</Text>
        </View>

        {/* Body */}
        <ScrollView style={{ flex: 1 }} contentContainerStyle={s.body} showsVerticalScrollIndicator={false}>
          {/* Exercise tabs */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.exTabs}>
            {exs.map((e, j) => {
              const eDone = e.sets.every(s => s.done);
              const cur = j === ei;
              return (
                <TouchableOpacity key={j} onPress={() => setEi(j)} activeOpacity={0.7}
                  style={[s.exTab, cur && s.exTabActive]}>
                  {eDone && <Icons.check size={13} color={cur ? C.orange : C.dim} />}
                  <Text style={[s.exTabText, cur && s.exTabTextActive, eDone && !cur && { color: C.dim }]}>{j + 1}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Current exercise */}
          <View style={s.exHeader}>
            <GroupBadge group={ex.group} size={50} />
            <View style={{ flex: 1 }}>
              <Text style={s.exName}>{ex.name}</Text>
              <Text style={s.exMeta}>{ex.group} · repos {mmss(ex.rest)}</Text>
            </View>
          </View>

          {/* Column labels */}
          <View style={s.colLabels}>
            <Text style={[s.colLabel, { width: 30 }]}>Set</Text>
            <Text style={[s.colLabel, { flex: 1, marginLeft: 10 }]}>Précédent</Text>
            <Text style={[s.colLabel, { marginRight: 52 }]}>Kg · Reps</Text>
          </View>

          {/* Sets */}
          {ex.sets.map((set, i) => (
            <SetRow
              key={i}
              idx={i}
              set={set}
              status={set.done ? 'done' : i === activeIdx ? 'active' : 'upcoming'}
              onWeight={d => patchSet(i, { weight: Math.max(0, Math.round((set.weight + d) * 2) / 2) })}
              onReps={d => patchSet(i, { reps: Math.max(0, set.reps + d) })}
              onValidate={() => validate(i)}
              onUndo={() => patchSet(i, { done: false })}
            />
          ))}

          {/* Add set */}
          <TouchableOpacity onPress={() => setExs(prev => prev.map((e, j) => j !== ei ? e : {
            ...e,
            sets: [...e.sets, {
              prev: '—',
              weight: e.sets[e.sets.length - 1].weight,
              reps: e.sets[e.sets.length - 1].reps,
              done: false,
            }],
          }))} activeOpacity={0.7} style={s.addSetBtn}>
            <Icons.plus size={18} color={C.dim} />
            <Text style={s.addSetText}>Ajouter une série</Text>
          </TouchableOpacity>

          {/* Next exercise */}
          {exs[ei + 1] && (
            <TouchableOpacity onPress={() => setEi(ei + 1)} activeOpacity={0.7} style={s.nextExBtn}>
              <Text style={s.nextExLabel}>Suivant</Text>
              <Text style={s.nextExName}>{exs[ei + 1].name}</Text>
              <Icons.chevR size={20} color={C.orange} />
            </TouchableOpacity>
          )}
        </ScrollView>

        {/* Rest timer */}
        {rest && (
          <RestTimer
            total={rest.total}
            remaining={rest.remaining}
            nextLabel={rest.nextLabel}
            onAdd={d => setRest(r => r ? {
              total: Math.max(15, r.total + d),
              remaining: Math.max(1, r.remaining + d),
              nextLabel: r.nextLabel,
            } : null)}
            onSkip={() => setRest(null)}
          />
        )}

        {/* Confirm finish */}
        {confirm && (
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
            <TouchableOpacity style={s.confirmOverlay} activeOpacity={1} onPress={() => setConfirm(false)} />
            <View style={s.confirmModal}>
              <RepmaxLogo size={28} />
              <Text style={s.confirmSets}>{doneSets}<Text style={s.confirmTotal}> / {totalSets}</Text></Text>
              <Text style={s.confirmTitle}>Terminer la séance ?</Text>
              <Text style={s.confirmSub}>{doneSets} séries enregistrées · {mmss(elapsed)} d'entraînement</Text>
              <TouchableOpacity onPress={onClose} activeOpacity={0.82} style={{ marginTop: 22 }}>
                <LinearGradient colors={OG} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.confirmSave}>
                  <Text style={s.confirmSaveText}>Terminer & enregistrer</Text>
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setConfirm(false)} activeOpacity={0.7} style={s.confirmContinue}>
                <Text style={s.confirmContinueText}>Continuer</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  screen: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: C.bg,
    zIndex: 50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 58,
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  closeBtn: {
    width: 40, height: 40, borderRadius: 12,
    borderWidth: 1, borderColor: C.line,
    backgroundColor: C.surface,
    alignItems: 'center', justifyContent: 'center',
  },
  sessionName: { fontFamily: F.bold, fontSize: 16, color: C.text },
  elapsed: { fontFamily: F.cBold, fontSize: 15, color: C.text },
  finishBtn: {
    height: 40, paddingHorizontal: 16, borderRadius: 12,
    backgroundColor: C.surface2,
    alignItems: 'center', justifyContent: 'center',
  },
  finishBtnText: { fontFamily: F.semi, fontSize: 14, color: C.text },

  progressWrap: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    marginTop: 8, paddingHorizontal: 20, marginBottom: 6,
  },
  progressTrack: {
    flex: 1, height: 6, borderRadius: 3, backgroundColor: C.surface2, overflow: 'hidden',
  },
  progressFill: {
    height: '100%', borderRadius: 3, backgroundColor: C.orange,
  },
  progressCount: { fontFamily: F.cBold, fontSize: 14, color: C.dim },

  body: { paddingHorizontal: 20, paddingBottom: 40 },

  exTabs: { flexDirection: 'row', gap: 8, paddingBottom: 16, paddingTop: 6 },
  exTab: {
    flexShrink: 0, height: 34, paddingHorizontal: 14, borderRadius: 11,
    borderWidth: 1, borderColor: C.line, backgroundColor: C.surface,
    flexDirection: 'row', alignItems: 'center', gap: 6,
  },
  exTabActive: { borderColor: C.orange, backgroundColor: C.orangeSoft },
  exTabText: { fontFamily: F.semi, fontSize: 13, color: C.faint },
  exTabTextActive: { color: C.orange },

  exHeader: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 18, marginTop: 6 },
  exName: { fontFamily: F.bold, fontSize: 20, letterSpacing: -0.2, color: C.text },
  exMeta: { marginTop: 3, fontFamily: F.med, fontSize: 13, color: C.dim },

  colLabels: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 12, paddingBottom: 8,
  },
  colLabel: { fontFamily: F.semi, fontSize: 11, letterSpacing: 0.8, textTransform: 'uppercase', color: C.faint },

  setRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: 12, paddingVertical: 11,
    borderRadius: 15, marginBottom: 8,
    borderWidth: 1, borderColor: C.line,
  },
  setRowActive: { backgroundColor: 'rgba(255,106,26,0.07)', borderColor: 'rgba(255,106,26,0.4)' },
  setRowDone: { backgroundColor: C.surface },
  setRowUpcoming: { opacity: 0.5 },

  setNum: {
    width: 30, height: 30, borderRadius: 9, flexShrink: 0,
    backgroundColor: C.surface2, alignItems: 'center', justifyContent: 'center',
  },
  setNumDone: { backgroundColor: C.orangeSoft },
  setNumText: { fontFamily: F.cBold, fontSize: 16, color: C.dim },

  stepper: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.bg, borderRadius: 11, borderWidth: 1, borderColor: C.lineStrong,
    overflow: 'hidden',
  },
  stepBtn: { width: 34, height: 44, alignItems: 'center', justifyContent: 'center' },
  stepVal: { minWidth: 46, alignItems: 'center', paddingHorizontal: 2 },
  stepValText: { fontFamily: F.cBold, fontSize: 21, color: C.text },
  stepSuffix: { fontSize: 12, color: C.dim },

  validateBtn: { marginLeft: 'auto' as any },
  validateGrad: {
    width: 46, height: 46, borderRadius: 13,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: C.orange, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.36, shadowRadius: 10, elevation: 8,
  },

  setPrev: { flex: 1, fontFamily: F.med, fontSize: 12.5, color: C.faint },
  setVals: { flexDirection: 'row', alignItems: 'baseline', gap: 14, marginRight: 6 },
  setVal: { fontFamily: F.cBold, fontSize: 21, color: C.dim },
  setValUnit: { fontSize: 12, color: C.faint },
  setCheck: {
    width: 30, height: 30, borderRadius: 9, flexShrink: 0,
    borderWidth: 1.5, borderColor: C.lineStrong,
    alignItems: 'center', justifyContent: 'center',
  },
  setCheckDone: { backgroundColor: C.orange, borderWidth: 0 },

  addSetBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    width: '100%', height: 48, marginTop: 6, borderRadius: 14,
    borderWidth: 1.5, borderColor: C.lineStrong, borderStyle: 'dashed',
  },
  addSetText: { fontFamily: F.semi, fontSize: 14.5, color: C.dim },

  nextExBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16,
    width: '100%', height: 56, marginTop: 12, borderRadius: 16,
    backgroundColor: C.surface, borderWidth: 1, borderColor: C.line,
  },
  nextExLabel: { fontFamily: F.med, fontSize: 12.5, color: C.faint },
  nextExName: { flex: 1, fontFamily: F.semi, fontSize: 15, color: C.text, textAlign: 'left' },

  restOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(6,6,7,0.72)',
  },
  restSheet: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    backgroundColor: C.surface,
    borderTopWidth: 1, borderTopColor: C.lineStrong,
    borderTopLeftRadius: 30, borderTopRightRadius: 30,
    padding: 14, paddingHorizontal: 26, paddingBottom: 40,
    shadowColor: '#000', shadowOffset: { width: 0, height: -20 }, shadowOpacity: 0.5, shadowRadius: 30, elevation: 20,
  },
  restHandle: { width: 40, height: 5, borderRadius: 3, backgroundColor: C.lineStrong, alignSelf: 'center', marginBottom: 22 },
  restTitle: {
    fontFamily: F.semi, fontSize: 12.5, letterSpacing: 2, textTransform: 'uppercase',
    color: C.orange, textAlign: 'center', marginBottom: 24,
  },
  restTime: { fontFamily: F.cBold, fontSize: 64, lineHeight: 72, color: C.text },
  restTotal: { fontFamily: F.med, fontSize: 13, color: C.dim, marginTop: 6 },
  restNext: { fontFamily: F.med, fontSize: 13.5, color: C.dim, textAlign: 'center', marginBottom: 22 },
  restBtns: { flexDirection: 'row', gap: 12 },
  restBtn: {
    flex: 1, height: 52, borderRadius: 15, alignItems: 'center', justifyContent: 'center',
    backgroundColor: C.surface2, borderWidth: 1, borderColor: C.lineStrong,
  },
  restBtnSkip: { flex: 1.3, backgroundColor: C.orange, borderWidth: 0 },
  restBtnText: { fontFamily: F.semi, fontSize: 15, color: C.text },

  confirmOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(6,6,7,0.74)',
  },
  confirmModal: {
    position: 'absolute',
    left: 30, right: 30,
    top: '50%' as any,
    transform: [{ translateY: -180 }],
    backgroundColor: C.surface,
    borderRadius: 26, padding: 26,
    borderWidth: 1, borderColor: C.lineStrong,
    alignItems: 'center',
  },
  confirmSets: { fontFamily: F.cBold, fontSize: 40, color: C.text, lineHeight: 44, marginTop: 16 },
  confirmTotal: { fontSize: 26, color: C.faint },
  confirmTitle: { fontFamily: F.semi, fontSize: 16, color: C.text, marginTop: 14 },
  confirmSub: { fontFamily: F.med, fontSize: 13.5, color: C.dim, marginTop: 6, textAlign: 'center', lineHeight: 20 },
  confirmSave: {
    width: '100%' as any,
    height: 52, borderRadius: 15, alignItems: 'center', justifyContent: 'center',
  },
  confirmSaveText: { fontFamily: F.bold, fontSize: 15.5, color: '#0A0A0B' },
  confirmContinue: {
    height: 50, width: '100%' as any,
    borderRadius: 15, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: C.lineStrong, marginTop: 10,
  },
  confirmContinueText: { fontFamily: F.semi, fontSize: 14.5, color: C.dim },
});
