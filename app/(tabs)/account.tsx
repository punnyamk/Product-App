import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const account = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>account</Text>
    </View>
  )
}

export default account

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"lightblue",
        alignItems:"center",
     justifyContent:"center",
    
    },
    text: {
     color:"red",
     
     

    }
})