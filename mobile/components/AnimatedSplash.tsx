import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Dimensions, StyleSheet } from 'react-native';

const { width, height } = Dimensions.get('window');

interface AnimatedSplashProps {
  onAnimationComplete: () => void;
}

export default function AnimatedSplash({ onAnimationComplete }: AnimatedSplashProps) {
  const hizliX = useRef(new Animated.Value(-width)).current;
  const pazarX = useRef(new Animated.Value(width)).current;
  const ihaleY = useRef(new Animated.Value(height)).current;
  const crashScale = useRef(new Animated.Value(1)).current;
  const containerOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // 1. Move texts in (Fast spring-like timing)
    Animated.parallel([
      Animated.timing(hizliX, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(pazarX, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(ihaleY, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // 2. Crash effect (Pop scale)
      Animated.sequence([
        Animated.timing(crashScale, {
          toValue: 1.2,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.spring(crashScale, {
          toValue: 1,
          friction: 4,
          tension: 100,
          useNativeDriver: true,
        }),
      ]).start(() => {
        // 3. Wait 1 second to let user see it, then fade out
        setTimeout(() => {
          Animated.timing(containerOpacity, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }).start(() => {
            onAnimationComplete();
          });
        }, 1000);
      });
    });
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: containerOpacity }]}>
      <Animated.View style={[styles.content, { transform: [{ scale: crashScale }] }]}>
        <View style={styles.topRow}>
          <Animated.Text style={[styles.text, styles.hizliText, { transform: [{ translateX: hizliX }] }]}>
            HIZLI
          </Animated.Text>
          <Animated.Text style={[styles.text, styles.pazarText, { transform: [{ translateX: pazarX }] }]}>
            PAZAR
          </Animated.Text>
        </View>
        <Animated.Text style={[styles.text, styles.ihaleText, { transform: [{ translateY: ihaleY }] }]}>
          İHALE
        </Animated.Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0a1628', // Koyu lacivert zemin
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  content: {
    alignItems: 'center',
  },
  topRow: {
    flexDirection: 'row',
    marginBottom: -5,
  },
  text: {
    fontSize: 42,
    fontWeight: '900',
    fontStyle: 'italic',
  },
  hizliText: {
    color: '#ffffff',
    marginRight: 10,
  },
  pazarText: {
    color: '#1c64f2',
  },
  ihaleText: {
    color: '#ffffff',
    fontSize: 52,
    letterSpacing: 2,
  },
});
