import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import React from 'react'
import { CustomButtonProps } from '@/type'

const CustomButton = ({
  onPress,
  title= "Click Me",
  style,
  textStyle,
  isLoading = false,
  leftIcon
}: CustomButtonProps) => {
  return (
    <TouchableOpacity className={`custom-btn ${style}`} onPress={onPress}>
       {leftIcon}

       <View className='flex-center flex-row'>
         {isLoading ? (
          <ActivityIndicator size="small" color="white" />
         ): (
         <Text className={`text-white paragraph-semibold ${textStyle}`}>{title}</Text>
         )}
       </View>
    </TouchableOpacity>
  )
}

export default CustomButton