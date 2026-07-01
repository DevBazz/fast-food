import { View, KeyboardAvoidingView, Platform, ScrollView, ImageBackground, Dimensions, Image, StatusBar } from 'react-native'
import React from 'react'
import { images } from '@/constants'
import { Slot } from 'expo-router'


const AuthLayout = () => {
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <ScrollView className="bg-white h-full" keyboardShouldPersistTaps="handled">
                <View className="w-full relative" style={{ height: Dimensions.get('screen').height / 2.9}}>
                    <ImageBackground source={images.loginGraphic} className="size-full rounded-b-lg" resizeMode="stretch" />
                    <Image source={images.logo} className="self-center size-48 absolute -bottom-16 z-10" />
                </View>
                <Slot />
                <StatusBar barStyle="light-content"/>
            </ScrollView>
        </KeyboardAvoidingView>
  )
}

export default AuthLayout