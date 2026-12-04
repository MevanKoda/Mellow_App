import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link, useFocusEffect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { messages } from '../src/content/messages';
import { getFavoriteIds, setFavoriteIds } from '../src/storage/favoritesStore';

export default function FavoritesScreen() {
  const [ids, setIds] = useState<string[]>([]);
  useFocusEffect(useCallback(() => { getFavoriteIds().then(setIds); }, []));
  const favorites = messages.filter((message) => ids.includes(message.id));
  async function remove(id: string) { const next = ids.filter((favoriteId) => favoriteId !== id); setIds(next); await setFavoriteIds(next); }
  return <SafeAreaView style={styles.safe}><ScrollView contentContainerStyle={styles.content}>
    <View style={styles.topline}><Link href="/" asChild><Pressable accessibilityRole="button" style={styles.back}><Text style={styles.backText}>←  Back</Text></Pressable></Link><Text style={styles.brand}>mellow<Text style={styles.dot}>.</Text></Text><View style={{width:62}}/></View>
    <Text style={styles.kicker}>YOUR LITTLE COLLECTION</Text><Text style={styles.title}>Saved thoughts</Text><Text style={styles.subtitle}>Keep the words you want to come back to.</Text>
    {favorites.length ? favorites.map((message) => <View key={message.id} style={styles.card}><Text style={styles.quote}>“{message.text}”</Text><View style={styles.bottom}><Text style={styles.note}>A gentle reminder</Text><Pressable onPress={() => remove(message.id)} accessibilityRole="button" accessibilityLabel="Remove saved message" style={styles.remove}><Text style={styles.removeText}>Remove</Text></Pressable></View></View>) : <View style={styles.empty}><Text style={styles.heart}>♡</Text><Text style={styles.emptyTitle}>Nothing saved just yet</Text><Text style={styles.emptyText}>When a message feels right, tap Save and it will be waiting here.</Text><Link href="/" asChild><Pressable style={styles.goHome}><Text style={styles.goHomeText}>Find a thought</Text></Pressable></Link></View>}
  </ScrollView></SafeAreaView>;
}

const styles=StyleSheet.create({safe:{flex:1,backgroundColor:'#F4F8FB'},content:{padding:24,paddingTop:10,paddingBottom:40,maxWidth:560,width:'100%',alignSelf:'center'},topline:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:42},back:{minHeight:44,justifyContent:'center',width:62},backText:{color:'#4C6D82',fontSize:13,fontWeight:'700'},brand:{fontSize:23,fontWeight:'800',color:'#263746',letterSpacing:-1},dot:{color:'#79AFA8'},kicker:{fontSize:10,letterSpacing:1.6,color:'#6C9D98',fontWeight:'800'},title:{color:'#263746',fontSize:32,letterSpacing:-0.8,fontWeight:'700',marginTop:9},subtitle:{color:'#718391',fontSize:14,marginTop:9,marginBottom:25},card:{backgroundColor:'#FFF',borderColor:'#E6EDF1',borderWidth:1,borderRadius:20,padding:20,marginBottom:13},quote:{color:'#304959',fontSize:19,lineHeight:28,fontWeight:'600'},bottom:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:16,paddingTop:13,borderTopColor:'#EEF2F4',borderTopWidth:1},note:{color:'#81919B',fontSize:12},remove:{minHeight:40,justifyContent:'center',paddingHorizontal:8},removeText:{color:'#708994',fontSize:12,fontWeight:'700'},empty:{alignItems:'center',backgroundColor:'#EAF2F6',borderRadius:24,padding:28,marginTop:10},heart:{fontSize:43,color:'#79AFA8',marginBottom:13},emptyTitle:{fontSize:18,color:'#36566A',fontWeight:'700'},emptyText:{color:'#718592',fontSize:13,lineHeight:20,textAlign:'center',marginTop:8,maxWidth:270},goHome:{marginTop:19,minHeight:44,justifyContent:'center',paddingHorizontal:19,borderRadius:24,backgroundColor:'#DCEAF4'},goHomeText:{color:'#315E82',fontSize:13,fontWeight:'700'}});
