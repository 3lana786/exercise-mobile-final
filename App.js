import React, { useState } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Text } from '@rneui/themed';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const exerciseData = [
  {
    id: '1',
    name: 'Push Ups',
    type: 'repetition',
    suggested: 'Running',
  },
  {
    id: '2',
    name: 'Running',
    type: 'duration',
    suggested: 'Plank',
  },
  {
    id: '3',
    name: 'Plank',
    type: 'duration',
    suggested: 'Push Ups',
  },
];

function Home({ navigation }) {
  const renderItem = ({ item }) => (
    <Button
      title={item.name}
      buttonStyle={styles.button}
      containerStyle={styles.buttonContainer}
      onPress={() =>
        navigation.push(
          item.type === 'repetition'
            ? 'RepetitionExercise'
            : 'DurationExercise',
          {
            exercise: item,
            exercises: exerciseData,
          }
        )
      }
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text h3 style={styles.title}>Exercise Tracker</Text>
      <FlatList
        data={exerciseData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
}

function RepetitionExercise({ route, navigation }) {
  const { exercise, exercises } = route.params;
  const [count, setCount] = useState(0);

  const suggestedExercise = exercises.find(
    (item) => item.name === exercise.suggested
  );

  const goToSuggested = () => {
    navigation.push(
      suggestedExercise.type === 'repetition'
        ? 'RepetitionExercise'
        : 'DurationExercise',
      {
        exercise: suggestedExercise,
        exercises: exercises,
      }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text h3 style={styles.title}>{exercise.name}</Text>
      <Text style={styles.counter}>{count}</Text>

      <Button
        title="Increase Count"
        buttonStyle={styles.button}
        containerStyle={styles.buttonContainer}
        onPress={() => setCount(count + 1)}
      />

      <Button
        title="Reset"
        buttonStyle={styles.button}
        containerStyle={styles.buttonContainer}
        onPress={() => setCount(0)}
      />

      <Button
        title={`Suggested: ${suggestedExercise.name}`}
        buttonStyle={styles.button}
        containerStyle={styles.buttonContainer}
        onPress={goToSuggested}
      />

      <Button
        title="Home"
        buttonStyle={styles.button}
        containerStyle={styles.buttonContainer}
        onPress={() => navigation.navigate('Home')}
      />
    </SafeAreaView>
  );
}

function DurationExercise({ route, navigation }) {
  const { exercise, exercises } = route.params;
  const [seconds, setSeconds] = useState(0);

  const suggestedExercise = exercises.find(
    (item) => item.name === exercise.suggested
  );

  const goToSuggested = () => {
    navigation.push(
      suggestedExercise.type === 'repetition'
        ? 'RepetitionExercise'
        : 'DurationExercise',
      {
        exercise: suggestedExercise,
        exercises: exercises,
      }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text h3 style={styles.title}>{exercise.name}</Text>
      <Text style={styles.counter}>{seconds} seconds</Text>

      <Button
        title="Start / Increase Time"
        buttonStyle={styles.button}
        containerStyle={styles.buttonContainer}
        onPress={() => setSeconds(seconds + 1)}
      />

      <Button
        title="Reset"
        buttonStyle={styles.button}
        containerStyle={styles.buttonContainer}
        onPress={() => setSeconds(0)}
      />

      <Button
        title={`Suggested: ${suggestedExercise.name}`}
        buttonStyle={styles.button}
        containerStyle={styles.buttonContainer}
        onPress={goToSuggested}
      />

      <Button
        title="Home"
        buttonStyle={styles.button}
        containerStyle={styles.buttonContainer}
        onPress={() => navigation.navigate('Home')}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="RepetitionExercise" component={RepetitionExercise} />
        <Stack.Screen name="DurationExercise" component={DurationExercise} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
  },
  counter: {
    textAlign: 'center',
    fontSize: 28,
    marginBottom: 20,
  },
  button: {
    padding: 12,
  },
  buttonContainer: {
    marginVertical: 8,
  },
});