import { View, Text } from 'react-native'
import React from 'react'
import { Slot } from 'expo-router'

export default function Home() {
  return (
      <View style={{paddingTop: 40}} className="bg-red-200 pt-20 " >
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
    </View>
  )
}