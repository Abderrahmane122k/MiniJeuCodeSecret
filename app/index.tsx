// app/index.tsx
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function MiniJeu4Chiffres() {
  const router = useRouter();

  const [codeSecret, setCodeSecret] = useState(genererCode());
  const [proposition, setProposition] = useState('');
  const [tentatives, setTentatives] = useState(0);

  function genererCode() {
    return Array.from({ length: 4 }, () => Math.floor(Math.random() * 10)).join('');
  }

  function analyserProposition(prop: string, code: string) {
    const feedback: string[] = [];
    const codeUtilise = [false, false, false, false];
    const propUtilise = [false, false, false, false];

    // + : bon chiffre, bonne position
    for (let i = 0; i < 4; i++) {
      if (prop[i] === code[i]) {
        feedback[i] = '+';
        codeUtilise[i] = true;
        propUtilise[i] = true;
      }
    }

    // - : chiffre présent mais mal placé
    for (let i = 0; i < 4; i++) {
      if (!propUtilise[i]) {
        for (let j = 0; j < 4; j++) {
          if (!codeUtilise[j] && prop[i] === code[j]) {
            feedback[i] = '-';
            codeUtilise[j] = true;
            propUtilise[i] = true;
            break;
          }
        }
      }
    }

    // X : absent
    for (let i = 0; i < 4; i++) {
      if (!feedback[i]) {
        feedback[i] = 'X';
      }
    }

    return feedback;
  }

  function validerProposition() {
    if (proposition.length !== 4 || !/^\d{4}$/.test(proposition)) {
      Alert.alert('Erreur', 'Veuillez entrer une combinaison de 4 chiffres.');
      return;
    }

    const feedback = analyserProposition(proposition, codeSecret);
    const nouvelleTentative = tentatives + 1;
    const gagne = feedback.every(f => f === '+');

    const propEnvoyee = proposition;
    setTentatives(nouvelleTentative);
    setProposition('');

    // navigation vers la page résultat
    router.push({
      pathname: '/resultat',
      params: {
        proposition: propEnvoyee,
        feedback: JSON.stringify(feedback),
        numero: String(nouvelleTentative),
        gagne: String(gagne),
        totalTentatives: String(nouvelleTentative),
        codeSecret,
      },
    });

    // si gagné, message + possibilité de rejouer
    if (gagne) {
      setTimeout(() => {
        Alert.alert(
          'Succès 🎉',
          `Bravo ! Code trouvé en ${nouvelleTentative} tentative(s).\n\nCode secret : ${codeSecret}`,
          [
            {
              text: 'Rejouer',
              onPress: () => {
                setCodeSecret(genererCode());
                setTentatives(0);
                setProposition('');
                router.replace('/');
              },
            },
          ]
        );
      }, 400);
    }
  }

  function rejouer() {
    setCodeSecret(genererCode());
    setTentatives(0);
    setProposition('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mini jeu - Code secret (4 chiffres)</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>+ : bon chiffre, bonne position</Text>
        <Text style={styles.infoText}>- : chiffre présent mais mal placé</Text>
        <Text style={styles.infoText}>X : chiffre absent</Text>
      </View>

      <Text style={styles.label}>Votre proposition :</Text>
      <TextInput
        style={styles.input}
        placeholder="Entrez 4 chiffres"
        keyboardType="numeric"
        maxLength={4}
        value={proposition}
        onChangeText={setProposition}
      />

      <Button
        title="Valider"
        onPress={validerProposition}
        disabled={proposition.length !== 4}
      />

      <Text style={styles.tentatives}>Tentatives : {tentatives}</Text>

      {tentatives > 0 && (
        <Button title="Rejouer" onPress={rejouer} color="#FF6B6B" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  infoBox: {
    backgroundColor: '#e3f2fd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  infoText: {
    color: '#1565C0',
    fontSize: 14,
    marginBottom: 4,
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#2196F3',
    borderRadius: 6,
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 16,
    fontSize: 18,
    textAlign: 'center',
    letterSpacing: 3,
  },
  tentatives: {
    marginTop: 16,
    fontSize: 16,
    textAlign: 'center',
  },
});
