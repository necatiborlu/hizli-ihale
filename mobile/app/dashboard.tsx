import BottomTabBar from '../components/BottomTabBar';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Header from '../components/Header';
import WelcomeSection from '../components/WelcomeSection';
import MetricCards from '../components/MetricCards';
import QuickActions from '../components/QuickActions';
import DailySummary from '../components/DailySummary';
import BidVolumeChart from '../components/BidVolumeChart';
import RecentAuctions from '../components/RecentAuctions';
import { Colors } from '../constants/Colors';

export default function Dashboard() {
  return (
    <View style={styles.container}>
      <Header />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <WelcomeSection />
        <MetricCards />
        <QuickActions />
        <DailySummary />
        <BidVolumeChart />
        <RecentAuctions />
      </ScrollView>
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },
});
