import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAppSelector, useAppDispatch } from '../store';
import { addProtocol, toggleProtocolActive } from '../store/protocolsSlice';
import { colors, spacing, fontSize, fontFamily, borderRadius } from '../theme/colors';
import { Protocol } from '../types';
import { protocolTemplates } from '../data/protocolTemplates';
import ProtocolCard from '../components/ProtocolCard';
import NeonText from '../components/NeonText';
import GlowingCard from '../components/GlowingCard';
import CyberpunkBackground from '../components/CyberpunkBackground';
import ScanlineOverlay from '../components/ScanlineOverlay';
import TerminalInput from '../components/TerminalInput';
import PulsingButton from '../components/PulsingButton';

const ProtocolLibraryScreen = ({ navigation }: any) => {
  const dispatch = useAppDispatch();
  const { protocols } = useAppSelector((state) => state.protocols);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'templates'>('all');

  const handleStartProtocol = (templateKey: string) => {
    const template = protocolTemplates[templateKey];
    
    const newProtocol: Protocol = {
      id: `protocol-${Date.now()}`,
      ...template,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true,
    };

    dispatch(addProtocol(newProtocol));
    
    navigation.navigate('ProtocolDetail', { protocolId: newProtocol.id });
  };

  const handleToggleProtocol = (protocolId: string) => {
    dispatch(toggleProtocolActive(protocolId));
  };

  const filteredProtocols = protocols.filter((protocol) => {
    const matchesSearch = protocol.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      protocol.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filter === 'active') {
      return matchesSearch && protocol.isActive;
    }
    
    return matchesSearch;
  });

  const templates = Object.entries(protocolTemplates);

  return (
    <View style={styles.container}>
      <CyberpunkBackground />
      <ScanlineOverlay />
      
      <View style={styles.header}>
        <NeonText size="xxl" color="cyan" glow terminal style={styles.title}>
          PROTOCOL LIBRARY
        </NeonText>
        
        <TerminalInput
          placeholder="SEARCH.PROTOCOLS..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
        />
        
        <View style={styles.filters}>
          <TouchableOpacity
            onPress={() => setFilter('all')}
            style={[
              styles.filterChip,
              filter === 'all' && styles.filterChipActive,
            ]}
          >
            <NeonText
              size="sm"
              color={filter === 'all' ? 'cyan' : 'green'}
              glow={filter === 'all'}
              status
            >
              ALL
            </NeonText>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => setFilter('active')}
            style={[
              styles.filterChip,
              filter === 'active' && styles.filterChipActive,
            ]}
          >
            <NeonText
              size="sm"
              color={filter === 'active' ? 'cyan' : 'green'}
              glow={filter === 'active'}
              status
            >
              ACTIVE
            </NeonText>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => setFilter('templates')}
            style={[
              styles.filterChip,
              filter === 'templates' && styles.filterChipActive,
            ]}
          >
            <NeonText
              size="sm"
              color={filter === 'templates' ? 'cyan' : 'green'}
              glow={filter === 'templates'}
              status
            >
              TEMPLATES
            </NeonText>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* User's Protocols */}
        {filter !== 'templates' && (
          <View style={styles.section}>
            <NeonText size="lg" color="magenta" terminal style={styles.sectionTitle}>
              MY PROTOCOLS
            </NeonText>
            
            {filteredProtocols.length === 0 ? (
              <GlowingCard glowColor="cyan" style={styles.emptyCard}>
                <NeonText size="md" color="cyan" terminal style={styles.emptyText}>
                  NO PROTOCOLS FOUND
                </NeonText>
                <NeonText size="sm" color="green" style={styles.emptySubtext}>
                  Initialize protocol from templates below
                </NeonText>
              </GlowingCard>
            ) : (
              filteredProtocols.map((protocol) => (
                <GlowingCard
                  key={protocol.id}
                  glowColor={protocol.isActive ? 'cyan' : 'green'}
                  pulse={protocol.isActive}
                  style={styles.protocolCardWrapper}
                >
                  <ProtocolCard
                    protocol={protocol}
                    onPress={() =>
                      navigation.navigate('ProtocolDetail', { protocolId: protocol.id })
                    }
                    onToggle={() => handleToggleProtocol(protocol.id)}
                  />
                </GlowingCard>
              ))
            )}
          </View>
        )}

        {/* Protocol Templates */}
        {filter !== 'active' && (
          <View style={styles.section}>
            <NeonText size="lg" color="magenta" terminal style={styles.sectionTitle}>
              AVAILABLE TEMPLATES
            </NeonText>
            
            {templates.map(([key, template]) => (
              <GlowingCard
                key={key}
                glowColor="green"
                borderShift
                style={styles.templateCard}
              >
                <View style={styles.templateHeader}>
                  <View style={styles.templateInfo}>
                    <NeonText size="lg" color="cyan" glow terminal>
                      {template.name}
                    </NeonText>
                    <NeonText size="sm" color="green" style={styles.templateDescription}>
                      {template.description}
                    </NeonText>
                    <NeonText size="xs" color="magenta" status style={styles.templateMeta}>
                      {template.compounds.length} COMPOUNDS
                    </NeonText>
                  </View>
                </View>
                
                <PulsingButton
                  onPress={() => handleStartProtocol(key)}
                  color="cyan"
                  style={styles.startButton}
                >
                  <NeonText size="md" color="cyan" glow terminal>
                    INITIALIZE
                  </NeonText>
                </PulsingButton>
              </GlowingCard>
            ))}
          </View>
        )}
        
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Cyberpunk FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreateProtocol')}
      >
        <NeonText size="xxl" color="cyan" glow>
          +
        </NeonText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    paddingBottom: spacing.md,
    zIndex: 10,
  },
  title: {
    marginBottom: spacing.md,
    fontFamily: fontFamily.mono,
    letterSpacing: 2,
  },
  searchInput: {
    marginBottom: spacing.md,
  },
  filters: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  filterChip: {
    backgroundColor: colors.surfaceGlow,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.surface,
    borderColor: colors.primary,
  },
  content: {
    flex: 1,
    zIndex: 1,
  },
  section: {
    padding: spacing.lg,
    paddingTop: 0,
  },
  sectionTitle: {
    marginBottom: spacing.md,
    fontFamily: fontFamily.mono,
    letterSpacing: 2,
  },
  emptyCard: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    marginBottom: spacing.sm,
    fontFamily: fontFamily.mono,
  },
  emptySubtext: {
    fontFamily: fontFamily.mono,
    textAlign: 'center',
    opacity: 0.7,
  },
  protocolCardWrapper: {
    marginBottom: spacing.md,
  },
  templateCard: {
    marginBottom: spacing.md,
    padding: spacing.lg,
  },
  templateHeader: {
    marginBottom: spacing.md,
  },
  templateInfo: {
    flex: 1,
  },
  templateDescription: {
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
    fontFamily: fontFamily.mono,
    lineHeight: 20,
    opacity: 0.8,
  },
  templateMeta: {
    fontFamily: fontFamily.mono,
  },
  startButton: {
    alignSelf: 'flex-start',
  },
  bottomPadding: {
    height: spacing.xxl * 2,
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 15,
    zIndex: 100,
  },
});

export default ProtocolLibraryScreen;
