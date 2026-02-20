import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Entypo from '@expo/vector-icons/Entypo';



export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.containerPerfil}>
        <Image style={styles.img} source={require('./assets/img/eu.jpg')}/>
        <View>
          <Text style={styles.titulo} >Dev Junior</Text>
          <Text style={styles.descricao} >Full Stack Developer</Text>
        </View>
        <View style={styles.redes}>
          <AntDesign name="github" size={32} color="black" />
          <FontAwesome5 name="linkedin" size={32} color="black" />
          <Entypo name="mail" size={32} color="black" />
        </View>
      </View>
      <View style={styles.footerContainer}>
        <Text style={styles.footer}>Victor Ferreira de Oliveira</Text>

      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#1c1c24',
    justifyContent: 'center',
  },
  containerPerfil: {
    backgroundColor: 'white',
    alignItems: 'center',
    padding: 25,
    borderRadius: 20,
    gap: 5,
    width: 225,
  },
  img: {
    width: 80,
    height: 80,
    borderRadius: 100,
    alignItems: 'center',
  },
  titulo: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 25,
  },
  descricao: {
      textAlign: 'center',
      fontSize: 15,
      fontWeight: 300
  },
  redes: {
    marginTop: 15,
    flexDirection: 'row',
    gap: 20,
  },
  footerContainer: {
    padding: 10,
  },
  footer: {
    color: 'white',
  }
});
