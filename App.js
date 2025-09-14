import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, TextInput, View, FlatList, Image } from 'react-native';
import { useState } from 'react';

export default function App() {

  const [keyword, setKeyword] = useState('');
  const [meals, setMeals] = useState([]);

  const handleFetch = () => {
  fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${keyword}`)
  .then(response => {
    if (!response.ok)
      throw new Error("Error in fetch:" + response.statusText);
      
    return response.json()
  })
  .then(data => setMeals(data.meals))
  .catch(err => console.error(err));    
}

  return (
    <View style={styles.container}>
      <TextInput style={styles.textInput} placeholder='Hae raaka-aineella'
        onChangeText={text => setKeyword(text)} 
        value={keyword} />
      <Button onPress={handleFetch} title="Find"/>
      <FlatList
      data={meals} 
      keyExtractor={(item) => item.idMeal}
      renderItem={({item}) =>
        <View>
          <Text style={{fontSize: 18, fontWeight: "bold"}}>
            {item.strMeal}
          </Text>
          <Image 
            source={{uri: item.strMealThumb}} 
            style={{width: 200, height: 200}} 
          />
        </View>}
    /> 
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 80,
  },
  textInput: {
    backgroundColor: '#DCDCDC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    marginBottom: 20,
  },
});
