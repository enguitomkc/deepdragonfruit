import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useScanStore } from '@/store/useScanStore';
import { Colors, BorderRadius, Spacing } from '@/constants/theme';
import { Typo } from '@/components/ui/Typography';
import { DataLeaf } from '@/components/ui/DataLeaf';
import { Badge } from '@/components/ui/Badge';
import type { ScanRecord } from '@/types';

function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function ScanItem({ scan, onPress }: { scan: ScanRecord; onPress: () => void }) {
  const { result } = scan;
  const isHealthy = result.isHealthy;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <DataLeaf style={styles.scanItem} padding={0}>
        <View style={styles.thumbnail}>
          {scan.imageUri ? (
            <Image
              source={{ uri: scan.imageUri }}
              style={styles.thumbnailImg}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.thumbnailImg, styles.thumbnailPlaceholder]}>
              <Ionicons name="image-outline" size={28} color={Colors.onSurfaceVariant} />
            </View>
          )}
        </View>
        <View style={styles.scanInfo}>
          <Typo variant="titleSm" color={Colors.onSurface} numberOfLines={1}>
            {result.disease}
          </Typo>
          <Typo
            variant="bodySm"
            color={Colors.onSurfaceVariant}
            style={styles.scanTimestamp}
          >
            {formatRelativeTime(scan.timestamp)}
          </Typo>
        </View>
        <View style={styles.scanRight}>
          <Badge
            label={isHealthy ? 'Healthy' : 'Diseased'}
            variant={isHealthy ? 'healthy' : 'diseased'}
            size="sm"
          />
          <Typo variant="labelSm" color={Colors.onSurfaceVariant} style={styles.confidenceText}>
            {Math.round(result.confidence * 100)}% confidence
          </Typo>
        </View>
      </DataLeaf>
    </TouchableOpacity>
  );
}

function EmptyState() {
  return (
    <DataLeaf style={styles.emptyCard} padding={Spacing[8]}>
      <View style={styles.emptyIconWrap}>
        <View style={styles.emptyCircle}>
          <Ionicons name="scan-outline" size={40} color={Colors.onSurfaceVariant} />
        </View>
      </View>
      <Typo variant="titleMd" color={Colors.onSurface} style={styles.emptyTitle}>
        No scans yet
      </Typo>
      <Typo variant="bodyMd" color={Colors.onSurfaceVariant} style={styles.emptySubtitle}>
        Scan your first dragon fruit plant to see diagnosis results here.
      </Typo>
    </DataLeaf>
  );
}

export function RecentScans() {
  const { recentScans, loadScans, isLoaded } = useScanStore();
  const router = useRouter();

  useEffect(() => {
    if (!isLoaded) {
      loadScans();
    }
  }, [isLoaded, loadScans]);

  return (
    <View>
      <View style={styles.sectionHeader}>
        <Typo variant="titleLg" color={Colors.onSurface}>
          Recent Scans
        </Typo>
        {recentScans.length > 0 && (
          <Typo variant="labelMd" style={styles.viewAll}>
            View all
          </Typo>
        )}
      </View>

      {recentScans.length === 0 ? (
        <EmptyState />
      ) : (
        <View style={styles.list}>
          {recentScans.slice(0, 5).map((scan) => (
            <ScanItem
              key={scan.id}
              scan={scan}
              onPress={() => router.push(`/results/${scan.id}` as const)}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing[3],
  },
  viewAll: {
    color: Colors.primary,
  },
  emptyCard: {
    alignItems: 'center',
  },
  emptyIconWrap: {
    marginBottom: Spacing[5],
  },
  emptyCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: Spacing[2],
  },
  emptySubtitle: {
    textAlign: 'center',
    maxWidth: 240,
  },
  list: {
    gap: Spacing[3],
  },
  scanItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing[3],
    gap: Spacing[3],
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
    flexShrink: 0,
  },
  thumbnailImg: {
    width: 60,
    height: 60,
  },
  thumbnailPlaceholder: {
    backgroundColor: Colors.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanInfo: {
    flex: 1,
    gap: 3,
  },
  scanTimestamp: {
    marginTop: 2,
  },
  scanRight: {
    alignItems: 'flex-end',
    gap: 4,
    flexShrink: 0,
  },
  confidenceText: {
    marginTop: 2,
  },
});
