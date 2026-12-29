import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Download, CalendarDays } from 'lucide-react-native';
import { Colors } from '../constants/Colors';

export default function WelcomeSection() {
  return (
    <View style={styles.container}>
      <View style={styles.textSection}>
        <Text style={styles.title}>Hoş Geldiniz, Admin</Text>
        <Text style={styles.subtitle}>
          İhale platformunuzda bugünkü performans ve bekleyen işlemler.
        </Text>
      </View>
      <View style={styles.buttonsRow}>
        <TouchableOpacity style={styles.outlineBtn}>
          <Download size={15} color={Colors.foreground} />
          <Text style={styles.outlineBtnText}>Rapor Al</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.primaryBtn}>
          <CalendarDays size={15} color={Colors.white} />
          <Text style={styles.primaryBtnText}>Zaman Çizelgesi</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
  },
  textSection: {
    marginBottom: 14,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.foreground,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 13.5,
    color: Colors.textMuted,
    marginTop: 4,
    lineHeight: 19,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  outlineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  outlineBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.foreground,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.white,
  },
});
