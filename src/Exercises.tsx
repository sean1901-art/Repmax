import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet } from 'react-native';
import { C, F } from './theme';
import { DATA } from './data';
import { Icons } from './icons';
import { Chip, GroupBadge } from './ui';

export default function Exercises() {
  const [group, setGroup] = useState('Tous');
  const [q, setQ] = useState('');

  const list = DATA.exercises.filter(e =>
    (group === 'Tous' || e.group === group) &&
    (q === '' || e.name.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <View style={{ flex: 1 }}>
      <View style={s.header}>
        <Text style={s.title}>Exercices</Text>
        <Text style={s.sub}>{DATA.exercises.length} mouvements · ta bibliothèque</Text>

        {/* Search */}
        <View style={s.searchBox}>
          <Icons.search size={19} color={C.faint} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Rechercher un exercice"
            placeholderTextColor={C.faint}
            style={s.searchInput}
          />
        </View>
      </View>

      {/* Filter chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
        {DATA.groups.map(g => (
          <Chip key={g} label={g} active={group === g} onPress={() => setGroup(g)} />
        ))}
      </ScrollView>

      {/* List */}
      <ScrollView contentContainerStyle={s.list} showsVerticalScrollIndicator={false}>
        {list.length === 0 ? (
          <View style={s.empty}>
            <Text style={s.emptyText}>Aucun exercice trouvé</Text>
          </View>
        ) : (
          list.map(e => (
            <View key={e.id} style={s.exRow}>
              <GroupBadge group={e.group} />
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                  <Text style={s.exName} numberOfLines={1}>{e.name}</Text>
                  {e.fav && <Icons.star size={13} color={C.orange} />}
                </View>
                <View style={s.exMeta}>
                  <Text style={s.exMetaText}>{e.group}</Text>
                  <View style={s.dot} />
                  <Text style={s.exMetaText}>{e.equip}</Text>
                </View>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={s.exLast}>{e.last}</Text>
                <Text style={s.exLastLabel}>dernière</Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingTop: 8 },
  title: { fontFamily: F.bold, fontSize: 27, letterSpacing: -0.5, color: C.text },
  sub: { fontFamily: F.med, fontSize: 14, color: C.dim, marginTop: 5 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 46,
    marginTop: 18,
    paddingHorizontal: 14,
    backgroundColor: C.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.line,
  },
  searchInput: {
    flex: 1,
    fontFamily: F.med,
    fontSize: 15,
    color: C.text,
  },
  chips: { flexDirection: 'row', gap: 9, paddingHorizontal: 20, paddingVertical: 16 },
  list: { paddingHorizontal: 20, paddingBottom: 130, gap: 10 },
  empty: { paddingVertical: 50, alignItems: 'center' },
  emptyText: { fontFamily: F.med, fontSize: 14, color: C.faint },
  exRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 13,
    backgroundColor: C.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.line,
  },
  exName: { fontFamily: F.semi, fontSize: 15.5, color: C.text, flex: 1 },
  exMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  exMetaText: { fontFamily: F.med, fontSize: 12, color: C.dim },
  dot: { width: 3, height: 3, borderRadius: 2, backgroundColor: C.faint },
  exLast: { fontFamily: F.cBold, fontSize: 16, color: C.text },
  exLastLabel: { fontFamily: F.med, fontSize: 11, color: C.faint, marginTop: 1 },
});
