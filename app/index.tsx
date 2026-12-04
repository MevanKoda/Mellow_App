import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { pickMessage } from '../src/features/messages/selection';
import { getFavoriteIds, setFavoriteIds } from '../src/storage/favoritesStore';
import type { Message, Mood } from '../src/types/message';

const moods: { id: Mood; label: string; emoji: string }[] = [
  { id: 'stressed', label: 'Stressed', emoji: '🌧️' }, { id: 'sad', label: 'A little low', emoji: '🌙' },
  { id: 'tired', label: 'Tired', emoji: '☁️' }, { id: 'motivated', label: 'Motivated', emoji: '🌱' },
];

export default function HomeScreen() {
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
    <View style={styles.topline}><View><Text style={styles.brand}>mellow<Text style={styles.dot}>.</Text></Text><Text style={styles.eyebrow}>A LITTLE SPACE FOR YOU</Text></View><Link href="/favorites" asChild><Pressable style={styles.favLink} accessibilityRole="button"><Text style={styles.favIcon}>♡</Text><Text style={styles.favLabel}>Saved</Text></Pressable></Link></View>
    <View style={styles.intro}><Text style={styles.kicker}>TAKE A BREATH</Text><Text style={styles.title}>What would feel{'\n'}helpful right now?</Text><Text style={styles.subtitle}>No wrong answer. Just start where you are.</Text></View>
    <View style={styles.moods}>{moods.map((item) => { const active = mood === item.id; return <Pressable key={item.id} onPress={() => choose(item.id)} accessibilityRole="button" accessibilityState={{ selected: active }} style={[styles.moodChip, active && styles.moodActive]}><Text style={styles.moodEmoji}>{item.emoji}</Text><Text style={[styles.moodText, active && styles.moodTextActive]}>{item.label}</Text></Pressable>; })}</View>
    <Pressable onPress={() => choose(undefined)} accessibilityRole="button" style={styles.surprise}><Text style={styles.sparkle}>✳</Text><Text style={styles.surpriseText}>Surprise me</Text><Text style={styles.arrow}>↗</Text></Pressable>
    {message ? <View style={styles.card}><View style={styles.cardTop}><Text style={styles.cardLabel}>A THOUGHT FOR YOU</Text><Text style={styles.quoteMark}>“</Text></View><Text style={styles.quote}>{message.text}</Text><View style={styles.cardBottom}><View style={styles.miniDot}/><Text style={styles.attribution}>A gentle reminder</Text></View><View style={styles.actions}><Pressable onPress={toggleFavorite} accessibilityRole="button" accessibilityLabel={saved ? 'Remove from saved messages' : 'Save this message'} style={[styles.saveButton, saved && styles.savedButton]}><Text style={[styles.saveText, saved && styles.savedText]}>{saved ? '♥  Saved' : '♡  Save'}</Text></Pressable><Pressable onPress={() => setMessage(pickMessage(mood, message.id))} accessibilityRole="button" style={styles.anotherButton}><Text style={styles.anotherText}>Another one  <Text style={styles.arrow}>↗</Text></Text></Pressable></View></View> : <View style={styles.emptyCard}><View style={styles.sun}><Text style={styles.sunEmoji}>☼</Text></View><Text style={styles.emptyTitle}>A small pause, just for you.</Text><Text style={styles.emptyText}>Choose a feeling above, or let us find a kind thought for this moment.</Text></View>}
    <Text style={styles.footer}>Take what you need. Leave the rest.</Text>
  </ScrollView></SafeAreaView>;
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#F4F8FB'},content:{paddingHorizontal:24,paddingTop:10,paddingBottom:34,maxWidth:560,width:'100%',alignSelf:'center'},topline:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},brand:{color:'#263746',fontSize:27,fontWeight:'800',letterSpacing:-1.2},dot:{color:'#79AFA8'},eyebrow:{color:'#8395A1',fontSize:9,letterSpacing:1.7,marginTop:1,fontWeight:'700'},favLink:{flexDirection:'row',alignItems:'center',gap:7,backgroundColor:'#FFF',paddingVertical:10,paddingHorizontal:14,borderRadius:22,borderWidth:1,borderColor:'#E5EDF1'},favIcon:{fontSize:19,color:'#4F7FA8'},favLabel:{color:'#42627B',fontSize:13,fontWeight:'700'},
  intro:{marginTop:42,marginBottom:23},kicker:{color:'#6C9D98',fontWeight:'800',fontSize:10,letterSpacing:1.8,marginBottom:10},title:{color:'#263746',fontSize:32,lineHeight:38,letterSpacing:-0.8,fontWeight:'700'},subtitle:{color:'#718391',fontSize:14,marginTop:10},moods:{flexDirection:'row',flexWrap:'wrap',gap:9},moodChip:{flexDirection:'row',alignItems:'center',gap:7,backgroundColor:'#FFF',borderRadius:23,borderWidth:1,borderColor:'#E3EBF0',paddingHorizontal:13,minHeight:44},moodActive:{backgroundColor:'#DCEAF4',borderColor:'#8EAFCA'},moodEmoji:{fontSize:14},moodText:{fontSize:12,fontWeight:'600',color:'#506575'},moodTextActive:{color:'#315E82'},
  surprise:{flexDirection:'row',alignItems:'center',marginTop:14,paddingVertical:9,gap:8,alignSelf:'flex-start'},sparkle:{color:'#6C9D98',fontSize:19},surpriseText:{color:'#426D70',fontSize:13,fontWeight:'700'},arrow:{color:'#6E9E9B'},card:{marginTop:16,backgroundColor:'#FFF',borderRadius:24,padding:23,borderWidth:1,borderColor:'#E6EDF1',shadowColor:'#537083',shadowOpacity:0.07,shadowRadius:18,shadowOffset:{width:0,height:8},elevation:2},cardTop:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},cardLabel:{fontSize:9,fontWeight:'800',letterSpacing:1.7,color:'#8AA0AB'},quoteMark:{color:'#B4D5CE',fontSize:48,height:37,lineHeight:55,fontFamily:'Georgia'},quote:{fontSize:25,lineHeight:34,fontWeight:'600',letterSpacing:-0.4,color:'#304959',marginTop:11,marginBottom:20},cardBottom:{flexDirection:'row',alignItems:'center',gap:8,paddingBottom:20,borderBottomWidth:1,borderBottomColor:'#EEF2F4'},miniDot:{width:7,height:7,borderRadius:4,backgroundColor:'#8AB8AE'},attribution:{color:'#81919B',fontSize:12},
  actions:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingTop:17},saveButton:{borderRadius:22,minHeight:44,justifyContent:'center',paddingHorizontal:17,backgroundColor:'#F1F6F8'},savedButton:{backgroundColor:'#DDF0EC'},saveText:{color:'#4A6C7C',fontWeight:'700',fontSize:13},savedText:{color:'#39766E'},anotherButton:{minHeight:44,justifyContent:'center',paddingHorizontal:6},anotherText:{color:'#315E82',fontWeight:'700',fontSize:13},emptyCard:{marginTop:25,borderRadius:24,padding:26,alignItems:'center',backgroundColor:'#EAF2F6',borderWidth:1,borderColor:'#E0EBF0'},sun:{width:56,height:56,borderRadius:28,backgroundColor:'#DDF0EC',alignItems:'center',justifyContent:'center',marginBottom:16},sunEmoji:{color:'#57918A',fontSize:34,lineHeight:40},emptyTitle:{color:'#36566A',fontSize:18,fontWeight:'700',textAlign:'center'},emptyText:{color:'#718592',fontSize:13,lineHeight:20,textAlign:'center',marginTop:8,maxWidth:280},footer:{textAlign:'center',color:'#98A7AF',fontSize:11,marginTop:25,letterSpacing:0.2}
});
