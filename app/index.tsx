import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BedDouble, Bookmark, CloudMoon, CloudRain, Moon, Sparkles, Sprout, Sun } from 'lucide-react-native';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { pickMessage } from '../src/features/messages/selection';
import { getFavoriteIds, setFavoriteIds } from '../src/storage/favoritesStore';
import type { Message, Mood } from '../src/types/message';
import { useMellowTheme, type ThemeColors } from '../src/theme/theme';
import { NotebookQuotePage } from '../src/components/NotebookQuotePage';

const moods = [
  { id: 'stressed' as Mood, label: 'Stressed', icon: CloudRain }, { id: 'sad' as Mood, label: 'A little low', icon: CloudMoon },
  { id: 'tired' as Mood, label: 'Tired', icon: BedDouble }, { id: 'motivated' as Mood, label: 'Motivated', icon: Sprout },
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
    <View style={styles.topline}><View><Text style={styles.brand}>mellow<Text style={styles.dot}>.</Text></Text><Text style={styles.eyebrow}>A LITTLE SPACE FOR YOU</Text></View><View style={styles.headerActions}><Pressable onPress={toggleMode} style={styles.themeButton} accessibilityRole="button" accessibilityLabel={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>{mode === 'light' ? <Moon size={19} color={colors.accent} strokeWidth={1.8} /> : <Sun size={19} color={colors.accent} strokeWidth={1.8} />}</Pressable><Link href="/favorites" asChild><Pressable style={styles.favLink} accessibilityRole="button"><Bookmark size={16} color={colors.accent} strokeWidth={1.8} /><Text style={styles.favLabel}>Saved notes</Text></Pressable></Link></View></View>
    <View style={styles.intro}><Text style={styles.kicker}>A MOMENT TO YOURSELF</Text><Text style={styles.title}>How are you{ '\n' }arriving today?</Text><Text style={styles.subtitle}>There is no right way to feel. Start wherever you are.</Text></View>
    <View style={styles.moods}>{moods.map((item) => { const active = mood === item.id; const MoodIcon = item.icon; return <Pressable key={item.id} onPress={() => choose(item.id)} accessibilityRole="button" accessibilityState={{ selected: active }} style={[styles.moodChip, active && styles.moodActive]}><MoodIcon size={15} color={active ? colors.accent : colors.muted} strokeWidth={1.8} /><Text style={[styles.moodText, active && styles.moodTextActive]}>{item.label}</Text></Pressable>; })}</View>
    <Pressable onPress={() => choose(undefined)} accessibilityRole="button" style={styles.surprise}><Sparkles size={17} color={colors.accent} strokeWidth={1.8} /><Text style={styles.surpriseText}>Surprise me</Text></Pressable>
    {message ? <NotebookQuotePage message={message} saved={saved} colors={colors} onToggleFavorite={toggleFavorite} onAnother={() => setMessage(pickMessage(mood, message.id))} /> : <View style={styles.emptyCard}><Sparkles size={25} color={colors.accent} strokeWidth={1.6} /><Text style={styles.emptyTitle}>A little room to breathe.</Text><Text style={styles.emptyText}>Choose a feeling above, or let a kind thought find its way to you.</Text></View>}
    <Text style={styles.footer}>Take what you need. Leave the rest.</Text>
  </ScrollView></SafeAreaView>;
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    safe:{flex:1,backgroundColor:c.background},content:{paddingHorizontal:24,paddingTop:12,paddingBottom:38,maxWidth:560,width:'100%',alignSelf:'center'},topline:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},headerActions:{flexDirection:'row',alignItems:'center',gap:8},themeButton:{width:42,height:42,borderRadius:12,alignItems:'center',justifyContent:'center',backgroundColor:c.paper,borderWidth:1,borderColor:c.border},brand:{color:c.ink,fontSize:29,fontWeight:'800',letterSpacing:-1.5},dot:{color:c.accent},eyebrow:{color:c.muted,fontSize:9,letterSpacing:1.6,marginTop:2,fontWeight:'700'},favLink:{flexDirection:'row',alignItems:'center',gap:7,backgroundColor:c.paper,paddingVertical:10,paddingHorizontal:12,borderRadius:12,borderWidth:1,borderColor:c.border,minHeight:42},favLabel:{color:c.ink,fontSize:12,fontWeight:'700'},
    intro:{marginTop:38,marginBottom:23},kicker:{color:c.accent,fontWeight:'800',fontSize:10,letterSpacing:1.6,marginBottom:10},title:{color:c.ink,fontSize:33,lineHeight:40,letterSpacing:-0.8,fontWeight:'700',fontFamily:'Georgia'},subtitle:{color:c.muted,fontSize:14,lineHeight:21,marginTop:10},moods:{flexDirection:'row',flexWrap:'wrap',gap:9},moodChip:{flexDirection:'row',alignItems:'center',gap:7,backgroundColor:c.chip,borderRadius:12,borderWidth:1,borderColor:c.border,paddingHorizontal:13,minHeight:44},moodActive:{backgroundColor:c.chipSelected,borderColor:c.accent},moodText:{fontSize:12,fontWeight:'600',color:c.ink},moodTextActive:{color:c.ink},
    surprise:{flexDirection:'row',alignItems:'center',marginTop:12,paddingVertical:10,gap:8,alignSelf:'flex-start'},surpriseText:{color:c.accent,fontSize:13,fontWeight:'700'},emptyCard:{marginTop:21,borderRadius:12,padding:26,alignItems:'center',backgroundColor:c.paperAlt,borderWidth:1,borderColor:c.border},emptyTitle:{color:c.ink,fontSize:19,fontWeight:'700',textAlign:'center',fontFamily:'Georgia',marginTop:10},emptyText:{color:c.muted,fontSize:13,lineHeight:21,textAlign:'center',marginTop:9,maxWidth:280},footer:{textAlign:'center',color:c.muted,fontSize:11,marginTop:25,letterSpacing:0.2}
  });
}
