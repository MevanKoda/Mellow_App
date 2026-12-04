import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { pickMessage } from '../src/features/messages/selection';
import { getFavoriteIds, setFavoriteIds } from '../src/storage/favoritesStore';
import type { Message, Mood } from '../src/types/message';
import { useMellowTheme, type ThemeColors } from '../src/theme/theme';

const moods: { id: Mood; label: string; emoji: string }[] = [
  { id: 'stressed', label: 'Stressed', emoji: '🌧️' }, { id: 'sad', label: 'A little low', emoji: '🌙' },
  { id: 'tired', label: 'Tired', emoji: '☁️' }, { id: 'motivated', label: 'Motivated', emoji: '🌱' },
];

export default function HomeScreen() {
  const { colors, mode, toggleMode } = useMellowTheme();
  const styles = makeStyles(colors);
  const [mood, setMood] = useState<Mood>();
  const [message, setMessage] = useState<Message>();
  const [favorites, setFavorites] = useState<string[]>([]);
  useEffect(() => { getFavoriteIds().then(setFavorites); }, []);
  function choose(nextMood?: Mood) { setMood(nextMood); setMessage(pickMessage(nextMood, message?.id)); }
  async function toggleFavorite() {
    if (!message) return;
    const next = favorites.includes(message.id) ? favorites.filter((id) => id !== message.id) : [...favorites, message.id];
    setFavorites(next); await setFavoriteIds(next);
  }
  const saved = !!message && favorites.includes(message.id);

  return <SafeAreaView style={styles.safe}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.topline}><View><Text style={styles.brand}>mellow<Text style={styles.dot}>.</Text></Text><Text style={styles.eyebrow}>A LITTLE SPACE FOR YOU</Text></View><View style={styles.headerActions}><Pressable onPress={toggleMode} style={styles.themeButton} accessibilityRole="button" accessibilityLabel={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}><Text style={styles.themeIcon}>{mode === 'light' ? '☾' : '☀'}</Text></Pressable><Link href="/favorites" asChild><Pressable style={styles.favLink} accessibilityRole="button"><Text style={styles.favIcon}>♡</Text><Text style={styles.favLabel}>Saved notes</Text></Pressable></Link></View></View>
    <View style={styles.intro}><Text style={styles.kicker}>A MOMENT TO YOURSELF</Text><Text style={styles.title}>How are you{ '\n' }arriving today?</Text><Text style={styles.subtitle}>There is no right way to feel. Start wherever you are.</Text></View>
    <View style={styles.moods}>{moods.map((item) => { const active = mood === item.id; return <Pressable key={item.id} onPress={() => choose(item.id)} accessibilityRole="button" accessibilityState={{ selected: active }} style={[styles.moodChip, active && styles.moodActive]}><Text style={styles.moodEmoji}>{item.emoji}</Text><Text style={[styles.moodText, active && styles.moodTextActive]}>{item.label}</Text></Pressable>; })}</View>
    <Pressable onPress={() => choose(undefined)} accessibilityRole="button" style={styles.surprise}><Text style={styles.sparkle}>✳</Text><Text style={styles.surpriseText}>Surprise me</Text><Text style={styles.arrow}>↗</Text></Pressable>
    {message ? <View style={styles.card}><View style={styles.pageHeader}><Text style={styles.cardLabel}>A NOTE FOR THIS MOMENT</Text><Text style={styles.pageNumber}>No. 01</Text></View><View style={styles.marginLine}/><Text style={styles.quote}>{message.text}</Text><View style={styles.cardBottom}><View style={styles.miniDot}/><Text style={styles.attribution}>Keep this close, if it helps.</Text></View><View style={styles.actions}><Pressable onPress={toggleFavorite} accessibilityRole="button" accessibilityLabel={saved ? 'Remove from saved messages' : 'Save this message'} style={[styles.saveButton, saved && styles.savedButton]}><Text style={[styles.saveText, saved && styles.savedText]}>{saved ? '♥  Saved' : '♡  Save note'}</Text></Pressable><Pressable onPress={() => setMessage(pickMessage(mood, message.id))} accessibilityRole="button" style={styles.anotherButton}><Text style={styles.anotherText}>Turn the page  <Text style={styles.arrow}>↗</Text></Text></Pressable></View></View> : <View style={styles.emptyCard}><View style={styles.sun}><Text style={styles.sunEmoji}>✳</Text></View><Text style={styles.emptyTitle}>A little room to breathe.</Text><Text style={styles.emptyText}>Choose a feeling above, or let a kind thought find its way to you.</Text></View>}
    <Text style={styles.footer}>Take what you need. Leave the rest.</Text>
  </ScrollView></SafeAreaView>;
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    safe:{flex:1,backgroundColor:c.background},content:{paddingHorizontal:24,paddingTop:12,paddingBottom:38,maxWidth:560,width:'100%',alignSelf:'center'},topline:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},headerActions:{flexDirection:'row',alignItems:'center',gap:8},themeButton:{width:42,height:42,borderRadius:12,alignItems:'center',justifyContent:'center',backgroundColor:c.paper,borderWidth:1,borderColor:c.border},themeIcon:{color:c.accent,fontSize:22},brand:{color:c.ink,fontSize:29,fontWeight:'800',letterSpacing:-1.5},dot:{color:c.accent},eyebrow:{color:c.muted,fontSize:9,letterSpacing:1.6,marginTop:2,fontWeight:'700'},favLink:{flexDirection:'row',alignItems:'center',gap:7,backgroundColor:c.paper,paddingVertical:10,paddingHorizontal:12,borderRadius:12,borderWidth:1,borderColor:c.border,minHeight:42},favIcon:{fontSize:19,color:c.accent},favLabel:{color:c.ink,fontSize:12,fontWeight:'700'},
    intro:{marginTop:38,marginBottom:23},kicker:{color:c.accent,fontWeight:'800',fontSize:10,letterSpacing:1.6,marginBottom:10},title:{color:c.ink,fontSize:33,lineHeight:40,letterSpacing:-0.8,fontWeight:'700',fontFamily:'Georgia'},subtitle:{color:c.muted,fontSize:14,lineHeight:21,marginTop:10},moods:{flexDirection:'row',flexWrap:'wrap',gap:9},moodChip:{flexDirection:'row',alignItems:'center',gap:7,backgroundColor:c.chip,borderRadius:12,borderWidth:1,borderColor:c.border,paddingHorizontal:13,minHeight:44},moodActive:{backgroundColor:c.chipSelected,borderColor:c.accent},moodEmoji:{fontSize:14},moodText:{fontSize:12,fontWeight:'600',color:c.ink},moodTextActive:{color:c.ink},
    surprise:{flexDirection:'row',alignItems:'center',marginTop:12,paddingVertical:10,gap:8,alignSelf:'flex-start'},sparkle:{color:c.accent,fontSize:18},surpriseText:{color:c.accent,fontSize:13,fontWeight:'700'},arrow:{color:c.accent},card:{marginTop:13,backgroundColor:c.paper,borderRadius:12,padding:23,borderWidth:1,borderColor:c.border,shadowColor:'#000000',shadowOpacity:0.12,shadowRadius:14,shadowOffset:{width:0,height:6},elevation:2},pageHeader:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',paddingBottom:13,borderBottomWidth:1,borderBottomColor:c.rule},cardLabel:{fontSize:9,fontWeight:'800',letterSpacing:1.5,color:c.muted},pageNumber:{fontSize:10,color:c.muted,fontFamily:'Georgia',fontStyle:'italic'},marginLine:{position:'absolute',left:19,top:55,bottom:21,width:1,backgroundColor:c.margin},quote:{fontSize:25,lineHeight:36,fontWeight:'400',letterSpacing:0,color:c.ink,marginTop:17,marginBottom:21,paddingLeft:13,fontFamily:'Georgia'},cardBottom:{flexDirection:'row',alignItems:'center',gap:8,paddingBottom:17,borderBottomWidth:1,borderBottomColor:c.rule},miniDot:{width:7,height:7,borderRadius:4,backgroundColor:c.accent},attribution:{color:c.muted,fontSize:12,fontStyle:'italic'},
    actions:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingTop:13},saveButton:{borderRadius:11,minHeight:44,justifyContent:'center',paddingHorizontal:15,backgroundColor:c.button},savedButton:{backgroundColor:c.saved},saveText:{color:c.ink,fontWeight:'700',fontSize:12},savedText:{color:c.ink},anotherButton:{minHeight:44,justifyContent:'center',paddingHorizontal:6},anotherText:{color:c.accent,fontWeight:'700',fontSize:12},emptyCard:{marginTop:21,borderRadius:12,padding:26,alignItems:'center',backgroundColor:c.paperAlt,borderWidth:1,borderColor:c.border},sun:{width:54,height:54,borderRadius:27,backgroundColor:c.background,alignItems:'center',justifyContent:'center',marginBottom:15},sunEmoji:{color:c.accent,fontSize:30,lineHeight:36},emptyTitle:{color:c.ink,fontSize:19,fontWeight:'700',textAlign:'center',fontFamily:'Georgia'},emptyText:{color:c.muted,fontSize:13,lineHeight:21,textAlign:'center',marginTop:9,maxWidth:280},footer:{textAlign:'center',color:c.muted,fontSize:11,marginTop:25,letterSpacing:0.2}
  });
}
