import { View, Text, Alert } from "react-native";
import React, { useState } from "react";
import CustomInput from "@/components/custom-input";
import CustomButton from "@/components/custom-button";
import { Link, router } from "expo-router";

const SignIn = () => {

const [isSubmitting, setIsSubmitting] = useState(false)
const [formData, setFormData] = useState({email: "", password: ""})

const onSubmit = async () => {
  if(!formData.email || !formData.password) Alert.alert("Error", "Please enter valid email and password")

    setIsSubmitting(true)

    try {
      router.replace("/")
    } catch (error: any) {
      Alert.alert("Error", error.message)
    } finally {
      setIsSubmitting(false)
    }
}

  return (
    <View className="gap-10 bg-white rounded-lg p-5 mt-5">
      
      <CustomInput
        placeholder="Enter your email"
        value={formData.email}
        onChangeText={(text) => setFormData((prev) => ({...prev, email: text}))}
        label="Email"
        keyboardType="email-address"
      />
      <CustomInput
        placeholder="Enter your password"
        value={formData.password}
        onChangeText={(text) => setFormData((prev) => ({...prev, password: text}))}
        label="Password"
        secureTextEntry={true}
      />
      <CustomButton 
       title="Sign In"
      />

      <View className="flex justify-center flex-row gap-2 -mt-2">
        <Text className="base-regular text-gray-100">
          Don&apos;t have an account 
        </Text>
        <Link href="/sign-up" className="base-bold text-primary">
          Sign Up
        </Link>
      </View>
    </View>
  );
};

export default SignIn;
