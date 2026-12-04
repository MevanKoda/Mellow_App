import { ArrowRight, Heart } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Message } from '../types/message';
import type { ThemeColors } from '../theme/theme';

type NotebookQuotePageProps = {
  message: Message;
  saved: boolean;
  colors: ThemeColors;
  onToggleFavorite: () => void;
  onAnother: () => void;
};

export function NotebookQuotePage({ message, saved, colors, onToggleFavorite, onAnother }: NotebookQuotePageProps) {
  const styles = makeStyles(colors);

  return (
    <View style={styles.page}>
      <View style={styles.binding}>
        {[0, 1, 2, 3].map((hole) => <View key={hole} style={styles.hole} />)}
      </View>
      <View style={styles.pageContent}>
        <View style={styles.pageHeader}>
          <View>
            <Text style={styles.kicker}>MELLOW / FIELD NOTES</Text>
            <Text style={styles.pageTitle}>A thought to keep</Text>
          </View>
          <Text style={styles.pageNumber}>01</Text>
        </View>

        <View style={styles.writingArea}>
          <View pointerEvents="none" style={styles.rules}>
            {[0, 1, 2, 3, 4].map((line) => <View key={line} style={styles.rule} />)}
          </View>
          <View style={styles.marginLine} />
          <Text style={styles.quote}>{message.text}</Text>
          <View style={styles.attributionRow}>
            <View style={styles.inkDot} />
            <Text style={styles.attribution}>Keep this close, if it helps.</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={onToggleFavorite}
            accessibilityRole="button"
            accessibilityLabel={saved ? 'Remove from saved messages' : 'Save this message'}
            accessibilityState={{ selected: saved }}
            style={[styles.actionButton, saved && styles.savedButton]}
          >
            <Heart size={17} color={colors.accent} fill={saved ? colors.accent : 'transparent'} strokeWidth={2} />
            <Text style={styles.actionText}>{saved ? 'Saved' : 'Save note'}</Text>
          </Pressable>
          <Pressable onPress={onAnother} accessibilityRole="button" style={styles.anotherButton}>
            <Text style={styles.anotherText}>Turn the page</Text>
            <ArrowRight size={16} color={colors.accent} strokeWidth={2} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

function makeStyles(c: ThemeColors) {
  return StyleSheet.create({
    page: { position: 'relative', flexDirection: 'row', marginTop: 13, backgroundColor: c.paper, borderRadius: 10, borderWidth: 1, borderColor: c.border, overflow: 'hidden', shadowColor: '#000000', shadowOpacity: 0.12, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 2 },
    binding: { width: 31, alignItems: 'center', justifyContent: 'space-evenly', paddingVertical: 23, borderRightWidth: 1, borderRightColor: c.rule, backgroundColor: c.paperAlt },
    hole: { width: 9, height: 9, borderRadius: 5, borderWidth: 1, borderColor: c.border, backgroundColor: c.background },
    pageContent: { flex: 1, minWidth: 0, padding: 18, paddingLeft: 16 },
    pageHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 13, borderBottomWidth: 1, borderBottomColor: c.rule },
    kicker: { color: c.muted, fontSize: 9, fontWeight: '800', letterSpacing: 1.35 },
    pageTitle: { color: c.ink, fontFamily: 'Georgia', fontSize: 17, fontWeight: '700', marginTop: 5 },
    pageNumber: { color: c.accent, fontFamily: 'Georgia', fontStyle: 'italic', fontSize: 13 },
    writingArea: { position: 'relative', paddingTop: 12, paddingBottom: 14 },
    rules: { position: 'absolute', top: 21, left: 0, right: 0, gap: 36 },
    rule: { height: 1, backgroundColor: c.rule, opacity: 0.85 },
    marginLine: { position: 'absolute', top: 12, bottom: 14, left: 8, width: 1, backgroundColor: c.margin },
    quote: { color: c.ink, fontFamily: 'Georgia', fontSize: 23, lineHeight: 36, fontWeight: '400', paddingLeft: 19, paddingTop: 3, paddingBottom: 13 },
    attributionRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginLeft: 19, paddingTop: 9, borderTopWidth: 1, borderTopColor: c.rule },
    inkDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: c.accent },
    attribution: { color: c.muted, fontSize: 12, fontStyle: 'italic' },
    actions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, paddingTop: 12, borderTopWidth: 1, borderTopColor: c.rule },
    actionButton: { minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 10, paddingHorizontal: 12, backgroundColor: c.button },
    savedButton: { backgroundColor: c.saved },
    actionText: { color: c.ink, fontSize: 12, fontWeight: '700' },
    anotherButton: { minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, paddingHorizontal: 4 },
    anotherText: { color: c.accent, fontSize: 12, fontWeight: '700' },
  });
}
