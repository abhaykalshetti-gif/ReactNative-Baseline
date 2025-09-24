import React from 'react'
import { View ,Text,  StyleSheet} from 'react-native'

const Drawer = () => {
  return (
    <View style={styles.container}>
          
          <Text style={styles.title}>Rect Drawer Navigation.</Text>
          <Text style={styles.text}>Default Page.</Text>

        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e6f7ff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: "#333",
  },
});



export default Drawer
