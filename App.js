// Consulta a API;
// Criação de função CallBack;
// Componentes reaproveitáveis;
// useState;
// useEffect;
// FlashList;

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, TextInput } from 'react-native';
import { FlashList } from "@shopify/flash-list";
import * as obj_DDD from './service/ddd.js';
import CardCidade from './components/card_cidade';
import React, { useState, useEffect } from 'react';

export default function App() {
  const [ddd, setDDD] = useState('');
  const [uf, setUf] = useState('');
  const [cities, setCities] = useState([]);

  // Estado para controlar a cor da borda da TextInput ao focar
  const [emFoco, setEmFoco] = useState(false);

  useEffect(() => {
    if (ddd.length === 2) {
      obj_DDD.buscarDDDCallBack(ddd, dados => {
        setUf(dados.state);
        setCities(dados.cities);
      });
    }
  }, [ddd]);

  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, { borderColor: emFoco ? '#05e7e7':'#018080' }]}
        placeholder="Enter DDD"
        keyboardType="numeric"
        maxLength={2}
        value={ddd}
        onChangeText={text => setDDD(text.replace(/[^0-9]/g, ''))}
        onFocus={() => setEmFoco(true)}
        onBlur={() => setEmFoco(false)}
      />

      <View style={styles.view_lista}>
        <FlashList
          data={cities}
          renderItem={({ item, index }) =>
            <CardCidade
              nome={item}
              uf={uf}
              key={index}
            />
          }
          estimatedItemSize={200}
        />
      </View>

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
    paddingTop:20
  },
  input: {
    width: '80%',
    padding: 10,
    borderWidth: 1,
    borderRadius: 5,
    marginVertical: 20,
    fontSize: 16
  },
  view_lista: {
    flex: 1, // Garante que view_lista ocupe todo o espaço disponível
    width: '100%',
  }
});
