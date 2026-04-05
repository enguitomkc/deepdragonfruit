import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';

interface KeyFindingsProps {
  symptoms: string[];
  description?: string;
}

export function KeyFindings({ symptoms, description }: KeyFindingsProps) {
  const hasSymptoms = symptoms.length > 0;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerDot} />
        <Typo variant="titleMd" color={Colors.onSurface}>
          Key Findings
        </Typo>
      </View>

      {hasSymptoms ? (
        <View style={styles.list}>
          {symptoms.map((symptom, index) => (
            <View key={index} style={styles.item}>
              <View style={styles.bullet} />
              <Typo variant="bodyMd" color={Colors.onSurfaceVariant} style={styles.symptomText}>
                {symptom}
              </Typo>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.healthyState}>
          <Typo variant="bodyMd" color={Colors.secondary}>
            No disease symptoms detected. Your plant looks healthy!
          </Typo>
        </View>
      )}

      {description && (
        <>
          <View style={styles.divider} />
          <Typo variant="bodySm" color={Colors.onSurfaceVariant} style={styles.description}>
            {description}
          </Typo>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: BorderRadius.lg,
    padding: Spacing[4],
    gap: Spacing[3],
    ...Shadows.ambientSm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[2],
  },
  headerDot: {
    width: 4,
    height: 20,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary,
  },
  list: {
    gap: Spacing[3],
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing[3],
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary,
    marginTop: 6,
    flexShrink: 0,
  },
  symptomText: {
    flex: 1,
  },
  healthyState: {
    backgroundColor: Colors.secondaryContainer,
    borderRadius: BorderRadius.md,
    padding: Spacing[3],
  },
  divider: {
    height: 1,
    backgroundColor: Colors.surfaceContainerHighest,
    marginVertical: Spacing[1],
  },
  description: {
    lineHeight: 20,
  },
});
