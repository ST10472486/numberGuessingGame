import React, { useState } from 'react';
import { StyleSheet, TextInput,Text,View,Button,Alert,TouchableWithoutFeedback,Keyboard} from 'react-native';

export default function App() {
  const generateRandomNumber = (): number => Math.floor(Math.random() * 100) + 1;

  const [secretNumber, setSecretNumber] = useState<number>(generateRandomNumber());
  const [guess, setGuess] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');
  const [guessCount, setGuessCount] = useState<number>(0);

  const handleGuess = (): void => {
    const numberGuess = parseInt(guess, 10);
    if (isNaN(numberGuess) || numberGuess < 1 || numberGuess > 100) {
      Alert.alert('Invalid Input', 'Please enter a number between 1 and 100');
      return;
    }

    setGuessCount(prev => prev + 1);

    if (numberGuess === secretNumber) {
      setFeedback(`Congratulations! The number was ${secretNumber}`);
    } else if (numberGuess > secretNumber) {
      setFeedback('Oops, too big! Try again.');
    } else {
      setFeedback('Oops, too low! Try again.');
    }

    setGuess('');
    Keyboard.dismiss();
  };

  const handleRestart = (): void => {
    setSecretNumber(generateRandomNumber());
    setGuess('');
    setFeedback('');
    setGuessCount(0);
  };

  return (
    <View style={{ flex: 1 }}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.container}>
          <Text style={styles.title}>Guessing Game!</Text>
          <Text style={styles.paragraph}>
            Guess a number from 1-100, I'll tell you if you're right...
          </Text>

          <TextInput
            style={styles.input}
            onChangeText={setGuess}
            value={guess}
            placeholder="Enter your guess"
            keyboardType="numeric"
            maxLength={3}
          />

          <View style={[styles.card, styles.blueCard]}>
            <Button title="Submit Guess" onPress={handleGuess} color="#5d93c2" />
          </View>

          {feedback !== '' && <Text style={styles.feedback}>{feedback}</Text>}
          <Text style={styles.counter}>Guesses: {guessCount}</Text>

          <View style={styles.buttonSpacing}>
            <View style={[styles.card, styles.redCard]}>
              <Button title="Restart Game" onPress={handleRestart} color="#5d93c2" />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    
  },
  paragraph: {
    margin: 24,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  container: {
    padding: 16,
    flex: 1,
    justifyContent: 'center',
    
  },
  title: {
    margin: 16,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  feedback: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
    fontWeight: '500',
  },
  counter: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 20,
  },
  buttonSpacing: {
    marginTop: 30,
  },
  card: {
    borderRadius: 10,
    marginVertical: 10,
    padding: 8,
    elevation: 3,
  },
  blueCard: {
    backgroundColor: 'rgba(30, 144, 255, 0.8)',
  },
  redCard: {
    backgroundColor: 'rgba(220, 20, 60, 0.8)',
  },
})