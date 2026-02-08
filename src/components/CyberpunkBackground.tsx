import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { colors } from '../theme/colors';

const { width, height } = Dimensions.get('window');

interface MatrixColumn {
  x: number;
  speed: number;
  chars: string[];
  animValue: Animated.Value;
}

const CyberpunkBackground: React.FC = () => {
  const columns = useRef<MatrixColumn[]>([]).current;
  const scanlineAnim = useRef(new Animated.Value(0)).current;

  // Matrix characters (peptide names, hex codes, symbols)
  const matrixChars = [
    'NAD+', 'BPC', 'TB5', 'GHK', 'EPI', 'MOT', 'RET', 'CJC', 'IPA', 'AOD',
    '0x0', '0x1', '0xFF', '0xA', '0xC', '0xE',
    'mg', 'mcg', 'ml', 'IU',
    '█', '▓', '▒', '░', '|', '/', '-', '\\',
    '>', '<', '*', '+', '=', '~',
  ];

  useEffect(() => {
    // Initialize matrix columns
    const numColumns = 20;
    for (let i = 0; i < numColumns; i++) {
      const column: MatrixColumn = {
        x: (width / numColumns) * i,
        speed: 1 + Math.random() * 2,
        chars: Array.from({ length: 30 }, () => 
          matrixChars[Math.floor(Math.random() * matrixChars.length)]
        ),
        animValue: new Animated.Value(0),
      };
      columns.push(column);
    }

    // Start matrix animations
    columns.forEach((col) => {
      Animated.loop(
        Animated.timing(col.animValue, {
          toValue: 1,
          duration: 10000 / col.speed,
          useNativeDriver: true,
        })
      ).start();
    });

    // Scanline animation
    Animated.loop(
      Animated.timing(scanlineAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const scanlineTranslateY = scanlineAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, height],
  });

  return (
    <View style={styles.container}>
      {/* Matrix Rain */}
      <View style={styles.matrixContainer}>
        {columns.map((col, index) => {
          const translateY = col.animValue.interpolate({
            inputRange: [0, 1],
            outputRange: [-height, height],
          });

          return (
            <Animated.View
              key={index}
              style={[
                styles.matrixColumn,
                {
                  left: col.x,
                  transform: [{ translateY }],
                },
              ]}
            >
              {col.chars.map((char, charIndex) => (
                <Animated.Text
                  key={charIndex}
                  style={[
                    styles.matrixChar,
                    {
                      opacity: charIndex === 0 ? 1 : 0.1 + charIndex * 0.03,
                    },
                  ]}
                >
                  {char}
                </Animated.Text>
              ))}
            </Animated.View>
          );
        })}
      </View>

      {/* CRT Scanline Effect */}
      <Animated.View
        style={[
          styles.scanline,
          {
            transform: [{ translateY: scanlineTranslateY }],
          },
        ]}
      />

      {/* Horizontal scanlines (static) */}
      <View style={styles.scanlineOverlay} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.background,
  },
  matrixContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  matrixColumn: {
    position: 'absolute',
    top: 0,
    flexDirection: 'column',
  },
  matrixChar: {
    fontFamily: 'Courier New',
    fontSize: 12,
    color: colors.matrix,
    textShadowColor: colors.accentGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
    height: 20,
  },
  scanline: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.primary,
    opacity: 0.3,
  },
  scanlineOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    // Create horizontal lines effect
    borderTopWidth: 1,
    borderTopColor: colors.scanline,
    borderStyle: 'solid',
  },
});

export default CyberpunkBackground;
