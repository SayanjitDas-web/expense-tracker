import { View, Text, TextInput } from 'react-native'
import React, { useState } from 'react'
import { Link } from 'expo-router'

export default function expense() {
    const [title, setTitle] = useState("")
  return (
    <View>
      <Text>expense</Text>
      <TextInput placeholder='Title' style={{ borderWidth:2,margin:20}} value={title} onChangeText={setTitle}/>
      <TextInput keyboardType="number-pad" placeholder='Expense' style={{ borderWidth:2,margin:20}} value={title} onChangeText={setTitle}/>
      <Link href="/">Save Expense</Link>
    </View>
  )
}