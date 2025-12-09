import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Resultat() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const proposition = String(params.proposition ?? '');
  const feedback = JSON.parse(String(params.feedback ?? '[]')) as string[];
  const numero = Number(params.numero ?? 0);
  const gagne = String(params.gagne ?? 'false') === 'true';
  const totalTentatives = Number(params.totalTentatives ?? 0);
  const codeSecret = String(params.codeSecret ?? '');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Résultat tentative #{numero}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Votre proposition :</Text>
        <Text style={styles.proposition}>{proposition}</Text>

        <View style={styles.feedbackRow}>
          {feedback.map((f, i) => (
            <View
              key={i}
              style={[
                styles.feedbackItem,
                f === '+'
                  ? styles.feedbackPlus
                  : f === '-'
                  ? styles.feedbackMoins
                  : styles.feedbackX,
              ]}
            >
              <Text style={styles.feedbackText}>{f}</Text>
            </View>
          ))}
        </View>
      </View>

      {gagne ? (
        <View style={styles.successBox}>
          <Text style={styles.successTitle}>Bravo ! 🎉</Text>
          <Text style={styles.successText}>
            Code trouvé en {totalTentatives} tentative(s).
          </Text>
          <Text style={styles.successCode}>Code secret : {codeSecret}</Text>
        </View>
      ) : (
        <Text style={styles.infoText}>
          Ce n'est pas encore le bon code, continue !
        </Text>
      )}

      <Button
        title={gagne ? 'Rejouer' : 'Retour'}
        onPress={() => router.replace('/')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#111827',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    color: '#F9FAFB',
    textAlign: 'center',
    marginBottom: 24,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#1F2937',
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
  },
  label: {
    color: '#D1D5DB',
    marginBottom: 8,
  },
  proposition: {
    fontSize: 28,
    letterSpacing: 6,
    color: '#60A5FA',
    textAlign: 'center',
    marginBottom: 16,
  },
  feedbackRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  feedbackItem: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  feedbackPlus: {
    borderColor: '#22C55E',
    backgroundColor: '#DCFCE7',
  },
  feedbackMoins: {
    borderColor: '#F59E0B',
    backgroundColor: '#FEF3C7',
  },
  feedbackX: {
    borderColor: '#6B7280',
    backgroundColor: '#111827',
  },
  feedbackText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  successBox: {
    marginBottom: 20,
    alignItems: 'center',
  },
  successTitle: {
    fontSize: 20,
    color: '#4ADE80',
    marginBottom: 6,
    fontWeight: 'bold',
  },
  successText: {
    color: '#E5E7EB',
    marginBottom: 4,
  },
  successCode: {
    color: '#93C5FD',
    fontStyle: 'italic',
  },
  infoText: {
    color: '#E5E7EB',
    textAlign: 'center',
    marginBottom: 20,
  },
});
