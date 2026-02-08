import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

const ScanlineOverlay: React.FC = () => {
  return (
    <View style={styles.container} pointerEvents="none">
      {/* Creates repeating horizontal scanline effect */}
      <View style={styles.scanlines} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
  },
  scanlines: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    // Create subtle horizontal line pattern
    borderTopWidth: 1,
    borderTopColor: colors.scanline,
    opacity: 0.1,
  },
});

export default ScanlineOverlay;
