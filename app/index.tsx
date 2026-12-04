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
    <View style={styles.topline}><View><Text style={styles.brand}>mellow<Text style={styles.dot}>.</Text></Text><Text style={styles.eyebrow}>A LITTLE SPACE FOR YOU</Text></View><Link href="/favorites" asChild><Pressable style={styles.favLink} accessibilityRole="button"><Text style={styles.favIcon}>♡</Text><Text style={styles.favLabel}>Saved notes</Text></Pressable></Link></View>
    <View style={styles.intro}><Text style={styles.kicker}>A MOMENT TO YOURSELF</Text><Text style={styles.title}>How are you{ '\n' }arriving today?</Text><Text style={styles.subtitle}>There is no right way to feel. Start wherever you are.</Text></View>
    <View style={styles.moods}>{moods.map((item) => { const active = mood === item.id; return <Pressable key={item.id} onPress={() => choose(item.id)} accessibilityRole="button" accessibilityState={{ selected: active }} style={[styles.moodChip, active && styles.moodActive]}><Text style={styles.moodEmoji}>{item.emoji}</Text><Text style={[styles.moodText, active && styles.moodTextActive]}>{item.label}</Text></Pressable>; })}</View>
    <Pressable onPress={() => choose(undefined)} accessibilityRole="button" style={styles.surprise}><Text style={styles.sparkle}>✳</Text><Text style={styles.surpriseText}>Surprise me</Text><Text style={styles.arrow}>↗</Text></Pressable>
    {message ? <View style={styles.card}><View style={styles.pageHeader}><Text style={styles.cardLabel}>A NOTE FOR THIS MOMENT</Text><Text style={styles.pageNumber}>No. 01</Text></View><View style={styles.marginLine}/><Text style={styles.quote}>{message.text}</Text><View style={styles.cardBottom}><View style={styles.miniDot}/><Text style={styles.attribution}>Keep this close, if it helps.</Text></View><View style={styles.actions}><Pressable onPress={toggleFavorite} accessibilityRole="button" accessibilityLabel={saved ? 'Remove from saved messages' : 'Save this message'} style={[styles.saveButton, saved && styles.savedButton]}><Text style={[styles.saveText, saved && styles.savedText]}>{saved ? '♥  Saved' : '♡  Save note'}</Text></Pressable><Pressable onPress={() => setMessage(pickMessage(mood, message.id))} accessibilityRole="button" style={styles.anotherButton}><Text style={styles.anotherText}>Turn the page  <Text style={styles.arrow}>↗</Text></Text></Pressable></View></View> : <View style={styles.emptyCard}><View style={styles.sun}><Text style={styles.sunEmoji}>✳</Text></View><Text style={styles.emptyTitle}>A little room to breathe.</Text><Text style={styles.emptyText}>Choose a feeling above, or let a kind thought find its way to you.</Text></View>}
    <Text style={styles.footer}>Take what you need. Leave the rest.</Text>
  </ScrollView></SafeAreaView>;
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#F5F0E6'},content:{paddingHorizontal:24,paddingTop:12,paddingBottom:38,maxWidth:560,width:'100%',alignSelf:'center'},topline:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},brand:{color:'#38372F',fontSize:29,fontWeight:'800',letterSpacing:-1.5},dot:{color:'#8B9C72'},eyebrow:{color:'#98917F',fontSize:9,letterSpacing:1.6,marginTop:2,fontWeight:'700'},favLink:{flexDirection:'row',alignItems:'center',gap:7,backgroundColor:'#FFFCF5',paddingVertical:10,paddingHorizontal:14,borderRadius:12,borderWidth:1,borderColor:'#E6DECC'},favIcon:{fontSize:19,color:'#687B56'},favLabel:{color:'#59634B',fontSize:12,fontWeight:'700'},
  intro:{marginTop:38,marginBottom:23},kicker:{color:'#85906B',fontWeight:'800',fontSize:10,letterSpacing:1.6,marginBottom:10},title:{color:'#39382F',fontSize:33,lineHeight:40,letterSpacing:-0.8,fontWeight:'700',fontFamily:'Georgia'},subtitle:{color:'#827B6D',fontSize:14,lineHeight:21,marginTop:10},moods:{flexDirection:'row',flexWrap:'wrap',gap:9},moodChip:{flexDirection:'row',alignItems:'center',gap:7,backgroundColor:'#FFFCF5',borderRadius:12,borderWidth:1,borderColor:'#E6DECC',paddingHorizontal:13,minHeight:44},moodActive:{backgroundColor:'#E7E9D8',borderColor:'#A8AD8C'},moodEmoji:{fontSize:14},moodText:{fontSize:12,fontWeight:'600',color:'#625E52'},moodTextActive:{color:'#4F5E3D'},
  surprise:{flexDirection:'row',alignItems:'center',marginTop:12,paddingVertical:10,gap:8,alignSelf:'flex-start'},sparkle:{color:'#82906A',fontSize:18},surpriseText:{color:'#687451',fontSize:13,fontWeight:'700'},arrow:{color:'#84906C'},card:{marginTop:13,backgroundColor:'#FFFCF5',borderRadius:12,padding:23,borderWidth:1,borderColor:'#E7DECB',shadowColor:'#756B54',shadowOpacity:0.08,shadowRadius:14,shadowOffset:{width:0,height:6},elevation:2},pageHeader:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',paddingBottom:13,borderBottomWidth:1,borderBottomColor:'#EAE2D3'},cardLabel:{fontSize:9,fontWeight:'800',letterSpacing:1.5,color:'#99917E'},pageNumber:{fontSize:10,color:'#A19A88',fontFamily:'Georgia',fontStyle:'italic'},marginLine:{position:'absolute',left:19,top:55,bottom:21,width:1,backgroundColor:'#E7BDB3'},quote:{fontSize:25,lineHeight:36,fontWeight:'400',letterSpacing:0,color:'#464337',marginTop:17,marginBottom:21,paddingLeft:13,fontFamily:'Georgia'},cardBottom:{flexDirection:'row',alignItems:'center',gap:8,paddingBottom:17,borderBottomWidth:1,borderBottomColor:'#EAE2D3'},miniDot:{width:7,height:7,borderRadius:4,backgroundColor:'#9BA47D'},attribution:{color:'#928A78',fontSize:12,fontStyle:'italic'},
  actions:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingTop:13},saveButton:{borderRadius:11,minHeight:44,justifyContent:'center',paddingHorizontal:15,backgroundColor:'#F1EEE3'},savedButton:{backgroundColor:'#E7E9D8'},saveText:{color:'#626B50',fontWeight:'700',fontSize:12},savedText:{color:'#526143'},anotherButton:{minHeight:44,justifyContent:'center',paddingHorizontal:6},anotherText:{color:'#596849',fontWeight:'700',fontSize:12},emptyCard:{marginTop:21,borderRadius:12,padding:26,alignItems:'center',backgroundColor:'#EAEBDD',borderWidth:1,borderColor:'#DDE0CF'},sun:{width:54,height:54,borderRadius:27,backgroundColor:'#F5F0E6',alignItems:'center',justifyContent:'center',marginBottom:15},sunEmoji:{color:'#82906A',fontSize:30,lineHeight:36},emptyTitle:{color:'#4E5140',fontSize:19,fontWeight:'700',textAlign:'center',fontFamily:'Georgia'},emptyText:{color:'#7C796A',fontSize:13,lineHeight:21,textAlign:'center',marginTop:9,maxWidth:280},footer:{textAlign:'center',color:'#A39A86',fontSize:11,marginTop:25,letterSpacing:0.2}
});
