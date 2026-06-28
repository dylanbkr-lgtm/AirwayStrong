// ============================================================
// SettingsScreen — Profile, subscription, preferences
// ============================================================

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { useStore } from '../store';

const PRICING: Array<{
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
}> = [
  {
    id: 'monthly',
    name: 'Premium Monthly',
    price: '$9.99',
    period: '/month',
    features: [
      'Full library of 10 exercises',
      'AI vision coaching',
      'Progress tracking',
      'Personalized routines',
    ],
  },
  {
    id: 'annual',
    name: 'Premium Annual',
    price: '$49.99',
    period: '/year',
    features: [
      'Everything in Premium Monthly',
      'Save 58% vs monthly',
      'Priority support',
      'Early access to new features',
    ],
    popular: true,
  },
];

export default function SettingsScreen() {
  const {
    subscription,
    user,
    cameraEnabled,
    setCameraEnabled,
    hapticEnabled,
    setHapticEnabled,
    soundEnabled,
    setSoundEnabled,
  } = useStore();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Settings</Text>

        {/* Profile Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile</Text>
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.name?.[0] ?? '?'}
              </Text>
            </View>
            <View>
              <Text style={styles.profileName}>{user?.name ?? 'Guest'}</Text>
              <Text style={styles.profileEmail}>
                {user?.email ?? 'Not signed in'}
              </Text>
            </View>
          </View>
        </View>

        {/* Subscription */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Subscription</Text>
          <View style={styles.currentTier}>
            <Text style={styles.tierLabel}>Current Plan:</Text>
            <Text style={styles.tierValue}>
              {subscription.tier === 'free' ? 'Free' : 'Premium'}
            </Text>
          </View>

          {subscription.tier === 'free' && (
            <View style={styles.pricingCards}>
              {PRICING.map((plan) => (
                <TouchableOpacity
                  key={plan.id}
                  style={[
                    styles.pricingCard,
                    plan.popular && styles.pricingCardPopular,
                  ]}
                  activeOpacity={0.7}
                >
                  {plan.popular && (
                    <View style={styles.popularBadge}>
                      <Text style={styles.popularBadgeText}>BEST VALUE</Text>
                    </View>
                  )}
                  <Text style={styles.planName}>{plan.name}</Text>
                  <View style={styles.priceRow}>
                    <Text style={styles.price}>{plan.price}</Text>
                    <Text style={styles.period}>{plan.period}</Text>
                  </View>
                  {plan.features.map((f, i) => (
                    <Text key={i} style={styles.featureItem}>
                      ✓ {f}
                    </Text>
                  ))}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.preferenceRow}>
            <Text style={styles.preferenceLabel}>Camera Tracking</Text>
            <Switch
              value={cameraEnabled}
              onValueChange={setCameraEnabled}
              trackColor={{ false: '#334155', true: '#38BDF8' }}
              thumbColor="#F1F5F9"
            />
          </View>
          <View style={styles.preferenceRow}>
            <Text style={styles.preferenceLabel}>Sound Effects</Text>
            <Switch
              value={soundEnabled}
              onValueChange={setSoundEnabled}
              trackColor={{ false: '#334155', true: '#38BDF8' }}
              thumbColor="#F1F5F9"
            />
          </View>
          <View style={styles.preferenceRow}>
            <Text style={styles.preferenceLabel}>Haptic Feedback</Text>
            <Switch
              value={hapticEnabled}
              onValueChange={setHapticEnabled}
              trackColor={{ false: '#334155', true: '#38BDF8' }}
              thumbColor="#F1F5F9"
            />
          </View>
        </View>

        {/* Legal */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Legal</Text>
          <TouchableOpacity style={styles.legalRow}>
            <Text style={styles.legalText}>Privacy Policy</Text>
            <Text style={styles.legalArrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.legalRow}>
            <Text style={styles.legalText}>Terms of Service</Text>
            <Text style={styles.legalArrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.legalRow}>
            <Text style={styles.legalText}>Health Disclaimer</Text>
            <Text style={styles.legalArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Disclaimer */}
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            This app is for wellness purposes only and is not a substitute for
            professional medical advice, diagnosis, or treatment. Always consult
            your healthcare provider about any sleep or breathing concerns.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  scrollContent: {
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F1F5F9',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    gap: 16,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#38BDF8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F1F5F9',
  },
  profileEmail: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
  },
  currentTier: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  tierLabel: {
    fontSize: 15,
    color: '#94A3B8',
  },
  tierValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F1F5F9',
    textTransform: 'capitalize',
  },
  pricingCards: {
    gap: 12,
  },
  pricingCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  pricingCardPopular: {
    borderColor: '#38BDF8',
    backgroundColor: '#1E293B',
  },
  popularBadge: {
    backgroundColor: '#38BDF8',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  popularBadgeText: {
    color: '#0F172A',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  planName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  price: {
    fontSize: 32,
    fontWeight: '800',
    color: '#F1F5F9',
  },
  period: {
    fontSize: 14,
    color: '#64748B',
    marginLeft: 4,
  },
  featureItem: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 6,
  },
  preferenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  preferenceLabel: {
    fontSize: 15,
    color: '#F1F5F9',
  },
  legalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  legalText: {
    fontSize: 15,
    color: '#F1F5F9',
  },
  legalArrow: {
    fontSize: 20,
    color: '#64748B',
  },
  disclaimer: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    marginBottom: 40,
  },
  disclaimerText: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
  },
});