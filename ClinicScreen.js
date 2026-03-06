import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInRight, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { COLORS } from '../theme/theme';
import { MOCK_USER, NEARBY_FACILITY, MOCK_WEEK, MOCK_VITALS, MOCK_AI_FOOD } from '../data/mockData';

const { height } = Dimensions.get('window');

export default function DashboardScreen() {
  const [mood, setMood] = useState(null);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [showCameraModal, setShowCameraModal] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const handleMoodSelect = (selectedMood) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setMood(selectedMood);
  };

  const handleAIScan = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setShowCameraModal(true);
    setIsScanning(true);
    
    setTimeout(() => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setIsScanning(false);
    }, 1800);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.delay(100).springify()}>
          
          {/* Header */}
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.greeting}>Good morning, Alex</Text>
              <Text style={styles.subGreeting}>Aura Score: <Text style={{color: COLORS.primary, fontWeight: 'bold'}}>92</Text></Text>
            </View>
            <Image source={{ uri: MOCK_USER.avatar }} style={styles.avatar} />
          </View>

          {/* Weekly Consistency Calendar */}
          <View style={styles.calendarContainer}>
            {MOCK_WEEK.map((day, index) => (
              <View key={index} style={styles.calendarDay}>
                <View style={[
                  styles.dayCircle,
                  day.status === 'healthy' && styles.dayHealthy,
                  day.status === 'normal' && styles.dayNormal,
                  day.status === 'missed' && styles.dayMissed,
                  day.status === 'today' && styles.dayToday
                ]}>
                  {day.status === 'healthy' && <Ionicons name="checkmark-sharp" size={14} color={COLORS.background} />}
                  {day.status === 'today' && <View style={styles.todayDot} />}
                </View>
                <Text style={[styles.dayText, day.status === 'today' && {color: COLORS.text, fontWeight: '700'}]}>
                  {day.day}
                </Text>
              </View>
            ))}
          </View>

          {/* RESTORED: Step Counter & Rank Card */}
          <Animated.View entering={FadeInDown.delay(150).springify()} style={styles.stepsCard}>
            <View style={styles.stepsHeader}>
              <View>
                <Text style={styles.stepsValue}>{MOCK_USER.steps}</Text>
                <Text style={styles.stepsLabel}>Steps • {MOCK_USER.distance}</Text>
              </View>
              <View style={styles.rankBadgeGold}>
                <Ionicons name="trophy" size={14} color={COLORS.background} style={{marginRight: 4}} />
                <Text style={styles.rankBadgeText}>{MOCK_USER.rank}</Text>
              </View>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: '85%' }]} />
            </View>
            <Text style={styles.progressText}>Only 1,568 steps to beat yesterday's record!</Text>
          </Animated.View>

          {/* Detailed Heart Rate & Calories */}
          <Text style={styles.sectionTitle}>Today's Vitals</Text>
          <View style={styles.vitalsGrid}>
            
            <Animated.View entering={FadeInDown.delay(200).springify()} style={[styles.vitalCard, {width: '48%'}]}>
              <View style={styles.vitalHeader}>
                <Feather name="activity" size={20} color={COLORS.alert} />
                <Text style={styles.vitalTitle}>Heart Rate</Text>
              </View>
              <Text style={styles.vitalMain}>{MOCK_VITALS.heartRate.avg} <Text style={styles.vitalUnit}>bpm avg</Text></Text>
              <View style={styles.vitalSubRow}>
                <Text style={styles.vitalSubText}><Feather name="arrow-up" size={12} color={COLORS.alert}/> {MOCK_VITALS.heartRate.high}</Text>
                <Text style={styles.vitalSubText}><Feather name="arrow-down" size={12} color={COLORS.tertiary}/> {MOCK_VITALS.heartRate.low}</Text>
              </View>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(300).springify()} style={[styles.vitalCard, {width: '48%'}]}>
              <View style={styles.vitalHeader}>
                <Feather name="flame" size={20} color="#F97316" />
                <Text style={styles.vitalTitle}>Calories</Text>
              </View>
              <Text style={styles.vitalMain}>{MOCK_VITALS.calories.consumed}</Text>
              <Text style={styles.vitalUnit}>/ {MOCK_VITALS.calories.goal} kcal</Text>
              
              <TouchableOpacity style={styles.scanBtn} onPress={handleAIScan}>
                <Ionicons name="camera" size={16} color={COLORS.background} />
                <Text style={styles.scanBtnText}>AI Scan</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>

          {/* Detailed Sleep Card */}
          <Animated.View entering={FadeInDown.delay(400).springify()} style={styles.sleepCard}>
            <View style={styles.sleepHeaderRow}>
              <View style={styles.vitalHeader}>
                <Feather name="moon" size={24} color={COLORS.secondary} />
                <Text style={[styles.vitalTitle, {fontSize: 18, marginLeft: 8}]}>Sleep Analysis</Text>
              </View>
              <View style={styles.rankBadge}>
                <Text style={styles.rankText}>{MOCK_VITALS.sleep.rank}</Text>
              </View>
            </View>
            
            <View style={{flexDirection: 'row', alignItems: 'baseline', marginTop: 12}}>
              <Text style={[styles.vitalMain, {fontSize: 32}]}>{MOCK_VITALS.sleep.time}</Text>
              <Text style={styles.sleepScore}> • Score: {MOCK_VITALS.sleep.score}/100</Text>
            </View>

            <View style={styles.aiAdviceBox}>
              <Feather name="cpu" size={16} color={COLORS.secondary} style={{marginTop: 2}} />
              <Text style={styles.aiAdviceText}>{MOCK_VITALS.sleep.aiAdvice}</Text>
            </View>
          </Animated.View>

          {/* Curated For You */}
          <Text style={styles.sectionTitle}>Curated For You</Text>
          <TouchableOpacity activeOpacity={0.9} onPress={() => { Haptics.selectionAsync(); setSelectedFacility(NEARBY_FACILITY); }}>
            <Animated.View entering={FadeInDown.delay(500).springify()} style={styles.facilityCard}>
              <Image source={{ uri: NEARBY_FACILITY.image }} style={styles.facilityImage} />
              <View style={styles.facilityOverlay}>
                <View style={styles.facilityTag}>
                  <Feather name="map-pin" size={12} color={COLORS.background} />
                  <Text style={styles.facilityTagText}>{NEARBY_FACILITY.distance}</Text>
                </View>
                <Text style={styles.facilityTitle}>{NEARBY_FACILITY.name}</Text>
                <Text style={styles.facilitySub}>{NEARBY_FACILITY.type}</Text>
              </View>
            </Animated.View>
          </TouchableOpacity>

          <View style={{height: 120}} /> 
        </Animated.View>
      </ScrollView>

      {/* AI Camera Scanner Modal */}
      {showCameraModal && (
        <Animated.View entering={SlideInDown.springify().damping(15)} exiting={SlideOutDown.duration(200)} style={styles.modalContainer}>
          <View style={styles.cameraMock}>
            <Image source={{ uri: MOCK_AI_FOOD.image }} style={styles.cameraImage} blurRadius={isScanning ? 10 : 0} />
            <View style={styles.cameraOverlay} />
            
            <TouchableOpacity style={styles.closeBtn} onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setShowCameraModal(false); }}>
              <Ionicons name="close" size={24} color={COLORS.text} />
            </TouchableOpacity>

            {isScanning ? (
              <View style={styles.scanningUI}>
                <Ionicons name="scan-outline" size={80} color={COLORS.primary} style={styles.scanIcon} />
                <Text style={styles.scanningText}>Aura AI is analyzing...</Text>
              </View>
            ) : (
              <Animated.View entering={FadeInDown.springify()} style={styles.aiResultCard}>
                <View style={styles.aiHeader}>
                  <Text style={styles.aiFoodName}>{MOCK_AI_FOOD.name}</Text>
                  <View style={styles.confidenceBadge}>
                    <Text style={styles.confidenceText}>{MOCK_AI_FOOD.confidence} Match</Text>
                  </View>
                </View>
                
                <View style={styles.aiCaloriesRow}>
                  <Text style={styles.aiCalories}>{MOCK_AI_FOOD.calories} <Text style={{fontSize: 16, color: COLORS.textMuted}}>kcal</Text></Text>
                </View>
                <Text style={styles.aiMacros}>{MOCK_AI_FOOD.macros}</Text>

                <TouchableOpacity style={styles.logBtn} onPress={() => {
                  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                  setShowCameraModal(false);
                }}>
                  <Text style={styles.logBtnText}>Log to Nutrition Tracker</Text>
                </TouchableOpacity>
              </Animated.View>
            )}
          </View>
        </Animated.View>
      )}

      {/* Facility Details Modal */}
      {selectedFacility && (
        <Animated.View entering={SlideInDown.springify().damping(15)} exiting={SlideOutDown.duration(200)} style={styles.modalContainer}>
          <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
            <Image source={{ uri: selectedFacility.image }} style={styles.modalImage} />
            <TouchableOpacity style={styles.closeBtn} onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setSelectedFacility(null); }}>
              <Ionicons name="close" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <View style={styles.modalContent}>
              <View style={styles.modalHeaderRow}>
                <Text style={styles.modalTitle}>{selectedFacility.name}</Text>
                <View style={styles.ratingBadge}><Ionicons name="star" size={16} color={COLORS.gold} /><Text style={styles.ratingText}>{selectedFacility.rating}</Text></View>
              </View>
              <Text style={styles.modalSubTitle}>{selectedFacility.type} • {selectedFacility.distance}</Text>
              <Text style={styles.modalDesc}>{selectedFacility.description}</Text>
              <TouchableOpacity style={styles.primaryBtn}>
                <Feather name="navigation" size={20} color={COLORS.background} style={{marginRight: 8}} />
                <Text style={styles.primaryBtnText}>Start Activity Route</Text>
              </TouchableOpacity>
              <View style={{height: 100}}/>
            </View>
          </ScrollView>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 60 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  greeting: { fontSize: 24, fontWeight: '700', color: COLORS.text },
  subGreeting: { fontSize: 16, color: COLORS.textMuted, marginTop: 4 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.surface },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.text, marginTop: 32, marginBottom: 16 },
  
  calendarContainer: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: COLORS.surface, padding: 16, borderRadius: 24, borderWidth: 1, borderColor: COLORS.surfaceLight },
  calendarDay: { alignItems: 'center' },
  dayCircle: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  dayHealthy: { backgroundColor: COLORS.primary },
  dayNormal: { backgroundColor: COLORS.surfaceLight },
  dayMissed: { backgroundColor: 'transparent', borderWidth: 1, borderColor: COLORS.surfaceLight, borderStyle: 'dashed' },
  dayToday: { backgroundColor: 'transparent', borderWidth: 2, borderColor: COLORS.primary },
  todayDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary },
  dayText: { fontSize: 12, color: COLORS.textMuted, fontWeight: '600' },

  // Restored Steps Styles
  stepsCard: { backgroundColor: COLORS.surface, padding: 24, borderRadius: 24, borderWidth: 1, borderColor: COLORS.surfaceLight, marginTop: 16 },
  stepsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  stepsValue: { fontSize: 40, fontWeight: '800', color: COLORS.text },
  stepsLabel: { fontSize: 16, color: COLORS.primary, fontWeight: '600', marginTop: 4 },
  rankBadgeGold: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.gold, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 100 },
  rankBadgeText: { color: COLORS.background, fontWeight: '800', fontSize: 13 },
  progressBarBg: { height: 8, backgroundColor: COLORS.surfaceLight, borderRadius: 4, marginTop: 24, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 4 },
  progressText: { color: COLORS.textMuted, fontSize: 13, marginTop: 12, fontWeight: '500' },

  vitalsGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  vitalCard: { backgroundColor: COLORS.surface, padding: 20, borderRadius: 24, borderWidth: 1, borderColor: COLORS.surfaceLight },
  vitalHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  vitalTitle: { color: COLORS.textMuted, fontSize: 14, fontWeight: '600', marginLeft: 8 },
  vitalMain: { color: COLORS.text, fontSize: 28, fontWeight: '800' },
  vitalUnit: { color: COLORS.textMuted, fontSize: 14, fontWeight: '600' },
  vitalSubRow: { flexDirection: 'row', marginTop: 12, gap: 12 },
  vitalSubText: { color: COLORS.text, fontSize: 13, fontWeight: '600' },
  
  sleepCard: { backgroundColor: COLORS.surface, padding: 20, borderRadius: 24, marginTop: 16, borderWidth: 1, borderColor: COLORS.surfaceLight },
  sleepHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sleepScore: { color: COLORS.primary, fontSize: 16, fontWeight: '700', marginLeft: 8 },
  rankBadge: { backgroundColor: 'rgba(139, 92, 246, 0.15)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 100 },
  rankText: { color: COLORS.secondary, fontWeight: '700', fontSize: 13 },
  aiAdviceBox: { flexDirection: 'row', backgroundColor: 'rgba(139, 92, 246, 0.05)', padding: 16, borderRadius: 16, marginTop: 16, borderWidth: 1, borderColor: 'rgba(139, 92, 246, 0.2)' },
  aiAdviceText: { color: COLORS.text, fontSize: 14, lineHeight: 20, marginLeft: 12, flex: 1 },

  scanBtn: { flexDirection: 'row', backgroundColor: COLORS.primary, paddingVertical: 10, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  scanBtnText: { color: COLORS.background, fontWeight: '700', fontSize: 14, marginLeft: 6 },

  facilityCard: { width: '100%', height: 200, borderRadius: 24, overflow: 'hidden', backgroundColor: COLORS.surface },
  facilityImage: { width: '100%', height: '100%', position: 'absolute' },
  facilityOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end', padding: 20 },
  facilityTag: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 100, marginBottom: 8 },
  facilityTagText: { color: COLORS.background, fontWeight: '800', fontSize: 12, marginLeft: 4 },
  facilityTitle: { color: COLORS.text, fontSize: 22, fontWeight: '800' },
  facilitySub: { color: COLORS.text, fontSize: 14, fontWeight: '500', marginTop: 4, opacity: 0.9 },

  modalContainer: { ...StyleSheet.absoluteFillObject, backgroundColor: COLORS.background, zIndex: 100 },
  closeBtn: { position: 'absolute', top: 50, right: 20, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', zIndex: 10 },
  
  cameraMock: { flex: 1, backgroundColor: '#000' },
  cameraImage: { width: '100%', height: '100%', position: 'absolute' },
  cameraOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.3)' },
  scanningUI: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scanIcon: { marginBottom: 16, opacity: 0.8 },
  scanningText: { color: COLORS.text, fontSize: 18, fontWeight: '600' },
  
  aiResultCard: { position: 'absolute', bottom: 40, left: 20, right: 20, backgroundColor: 'rgba(24, 24, 27, 0.9)', padding: 24, borderRadius: 32, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  aiHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  aiFoodName: { color: COLORS.text, fontSize: 24, fontWeight: '800' },
  confidenceBadge: { backgroundColor: 'rgba(0, 255, 163, 0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 100 },
  confidenceText: { color: COLORS.primary, fontSize: 12, fontWeight: '700' },
  aiCaloriesRow: { marginTop: 16, marginBottom: 8 },
  aiCalories: { color: COLORS.text, fontSize: 36, fontWeight: '800' },
  aiMacros: { color: COLORS.textMuted, fontSize: 14, fontWeight: '500', marginBottom: 24 },
  logBtn: { backgroundColor: COLORS.primary, padding: 18, borderRadius: 100, alignItems: 'center' },
  logBtnText: { color: COLORS.background, fontSize: 16, fontWeight: '800' },

  modalImage: { width: '100%', height: 350 },
  modalContent: { padding: 24, marginTop: -30, backgroundColor: COLORS.background, borderTopLeftRadius: 32, borderTopRightRadius: 32 },
  modalHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  modalTitle: { fontSize: 28, fontWeight: '800', color: COLORS.text, width: '75%' },
  ratingBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 100, borderWidth: 1, borderColor: COLORS.surfaceLight },
  ratingText: { color: COLORS.text, fontWeight: '700', marginLeft: 4, fontSize: 16 },
  modalSubTitle: { fontSize: 16, color: COLORS.primary, fontWeight: '600', marginTop: 8 },
  modalDesc: { fontSize: 15, color: COLORS.textMuted, lineHeight: 24, marginTop: 16 },
  primaryBtn: { flexDirection: 'row', backgroundColor: COLORS.primary, padding: 20, borderRadius: 100, alignItems: 'center', justifyContent: 'center', marginTop: 24 },
  primaryBtnText: { color: COLORS.background, fontSize: 16, fontWeight: '800' },
});