import { useEffect, useRef, useState } from 'react';
import {
  Animated, StyleSheet, View, Text,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import {
  Sora_400Regular,
  Sora_500Medium,
  Sora_600SemiBold,
  Sora_700Bold,
  Sora_800ExtraBold,
} from '@expo-google-fonts/sora';
import {
  SairaCondensed_600SemiBold,
  SairaCondensed_700Bold,
  SairaCondensed_800ExtraBold,
} from '@expo-google-fonts/saira-condensed';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { C, F } from './src/theme';
import { RepmaxLogo } from './src/icons';
import { TabBar } from './src/ui';
import Dashboard from './src/Dashboard';
import Exercises from './src/Exercises';
import Session from './src/Session';

function Splash({ onDone }: { onDone: () => void }) {
  const opacity = useRef(new Animated.Value(1)).current;
  const barWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(barWidth, {
      toValue: 1,
      duration: 1800,
      useNativeDriver: false,
    }).start();
    const t = setTimeout(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => onDone());
    }, 1850);
    return () => clearTimeout(t);
  }, []);

  return (
    <Animated.View style={[{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }, { opacity, zIndex: 100 }]} pointerEvents="box-none">
      <View style={s.splash}>
        <View style={s.splashGlow} />
        <RepmaxLogo size={84} />
        <Text style={s.splashTagline}>Track · Progress · Dominate</Text>

        {/* Loading bar */}
        <View style={s.splashBarTrack}>
          <Animated.View style={[s.splashBarFill, { width: barWidth.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]} />
        </View>
      </View>
    </Animated.View>
  );
}

function Inner() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<'home' | 'exercises'>('home');
  const [inSession, setInSession] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar style="light" />

      {/* Main content */}
      <View style={{ flex: 1, paddingTop: insets.top }}>
        {tab === 'home'
          ? <Dashboard onStart={() => setInSession(true)} onExercises={() => setTab('exercises')} />
          : <Exercises />
        }
      </View>

      {/* Tab bar (with bottom safe area) */}
      <TabBar tab={tab} onTab={t => setTab(t as 'home' | 'exercises')} onStart={() => setInSession(true)} />
      <View style={{ height: insets.bottom }} />

      {/* Session overlay */}
      {inSession && (
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} pointerEvents="box-none">
          <Session onClose={() => setInSession(false)} />
        </View>
      )}

      {/* Splash */}
      {showSplash && <Splash onDone={() => setShowSplash(false)} />}
    </View>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Sora_400Regular,
    Sora_500Medium,
    Sora_600SemiBold,
    Sora_700Bold,
    Sora_800ExtraBold,
    SairaCondensed_600SemiBold,
    SairaCondensed_700Bold,
    SairaCondensed_800ExtraBold,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}>
        <RepmaxLogo size={60} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <Inner />
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  splash: {
    ...{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
    backgroundColor: '#08080A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashGlow: {
    position: 'absolute',
    top: '30%',
    left: '50%',
    marginLeft: -160,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: 'rgba(255,106,26,0.18)',
  },
  splashTagline: {
    fontFamily: F.semi,
    fontSize: 11,
    letterSpacing: 3,
    textTransform: 'uppercase',
    color: 'rgba(255,106,26,0.7)',
    marginTop: 16,
  },
  splashBarTrack: {
    position: 'absolute',
    bottom: 84,
    width: 132,
    height: 3,
    borderRadius: 2,
    backgroundColor: C.surface2,
    overflow: 'hidden',
  },
  splashBarFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: C.orange,
  },
});
