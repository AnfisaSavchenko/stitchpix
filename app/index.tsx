import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '@/constants/theme';

export default function HomeScreen() {
  const handleCreatePattern = () => {
    // Placeholder for future navigation
    console.log('Create New Pattern pressed');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Message */}
        <View style={styles.headerSection}>
          <Text style={styles.welcomeText}>Welcome to Stitchpix!</Text>
          <Text style={styles.subtitleText}>
            Transform your photos into beautiful crochet patterns
          </Text>
        </View>

        {/* Create New Pattern Button */}
        <TouchableOpacity
          style={styles.createButton}
          onPress={handleCreatePattern}
          activeOpacity={0.8}
        >
          <Text style={styles.createButtonText}>+ Create New Pattern</Text>
        </TouchableOpacity>

        {/* Pattern Gallery Section */}
        <View style={styles.gallerySection}>
          <Text style={styles.sectionTitle}>My Patterns</Text>

          {/* Placeholder for empty state */}
          <View style={styles.emptyStateCard}>
            <View style={styles.emptyStateIconContainer}>
              <Text style={styles.emptyStateIcon}>🧶</Text>
            </View>
            <Text style={styles.emptyStateTitle}>No patterns yet</Text>
            <Text style={styles.emptyStateDescription}>
              Your saved patterns will appear here.{'\n'}
              Tap &ldquo;Create New Pattern&rdquo; to get started!
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  headerSection: {
    marginBottom: SPACING.xl,
    marginTop: SPACING.sm,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.charcoal,
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitleText: {
    fontSize: 16,
    color: COLORS.charcoal,
    opacity: 0.7,
    lineHeight: 22,
    marginTop: 4,
  },
  createButton: {
    backgroundColor: COLORS.terracotta,
    paddingVertical: 18,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.terracotta,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    marginBottom: SPACING.xxl,
  },
  createButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  gallerySection: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.charcoal,
    marginBottom: 20,
    letterSpacing: -0.3,
  },
  emptyStateCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.small,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    minHeight: 280,
  },
  emptyStateIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyStateIcon: {
    fontSize: 40,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.charcoal,
    marginBottom: 12,
    letterSpacing: -0.2,
  },
  emptyStateDescription: {
    fontSize: 15,
    color: COLORS.charcoal,
    opacity: 0.6,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 280,
  },
});
