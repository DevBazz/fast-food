import { View, Text, Alert } from "react-native";
import React, { useState } from "react";
import CustomInput from "@/components/custom-input";
import CustomButton from "@/components/custom-button";
import { Link, router } from "expo-router";
import { createUser } from "@/utils/appwrite";

const SignUp = () => {

const [isSubmitting, setIsSubmitting] = useState(false)
const [formData, setFormData] = useState({name: "", email: "", password: ""})

const onSubmit = async () => {

  const {name, email, password} = formData

  if(!name || !email || !password) return Alert.alert("Error", "Please enter valid fields")

    setIsSubmitting(true)

    try {
      await createUser({name, email, password})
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
        placeholder="Enter your full name"
        value={formData.name}
        onChangeText={(text) => setFormData((prev) => ({...prev, name: text}))}
        label="Full Name"
      />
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
       title="Sign Up"
       isLoading={isSubmitting}
       onPress={onSubmit}
      />

      <View className="flex justify-center flex-row gap-2 -mt-2">
        <Text className="base-regular text-gray-100">
          Already have an account 
        </Text>
        <Link href="/sign-in" className="base-bold text-primary">
          Sign In
        </Link>
      </View>
    </View>
  );
};

export default SignUp;
