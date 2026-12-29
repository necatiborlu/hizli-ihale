import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { PlusSquare, Archive } from 'lucide-react-native';
import { Colors } from '../constants/Colors';
import { useRouter } from 'expo-router';

export default function QuickActions() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Yeni Araç Ekle */}
      <TouchableOpacity 
        style={styles.card} 
        activeOpacity={0.7} 
        onPress={() => router.push('/add-vehicle')}
      >
        <View style={styles.iconContainer}>
          <PlusSquare size={22} color={Colors.primary} />
        </View>
        <Text style={styles.cardTitle}>Yeni Araç Ekle</Text>
        <Text style={styles.cardDesc}>Envantere yeni kayıt oluştur</Text>
      </TouchableOpacity>

      {/* Taslaklar */}
      <TouchableOpacity 
        style={styles.card} 
        activeOpacity={0.7}
        onPress={() => router.push('/drafts')}
      >
        <View style={[styles.iconContainer, { backgroundColor: '#fff7ed' }]}>
          <Archive size={22} color="#ea580c" />
        </View>
        <Text style={styles.cardTitle}>Taslaklar</Text>
        <Text style={styles.cardDesc}>Taslak ihalelere dön</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginTop: 12,
  },
  card: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  cardTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.foreground,
  },
  cardDesc: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 15,
  },
});
