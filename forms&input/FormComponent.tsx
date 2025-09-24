// App.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  FlatList,
} from "react-native";
import { Formik } from "formik";
import * as Yup from "yup";
import {
  GestureHandlerRootView,
  Swipeable,
} from "react-native-gesture-handler";

// ✅ Validation schema using Yup
const SignupSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function App() {
  const [users, setUsers] = useState<{ id: string; name: string; email: string; password: string }[]>([]);

  const handleDelete = (id: string) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            <Text style={styles.title}>🚀 Sign Up Form</Text>

            {/* ✅ Formik form */}
            <Formik
              initialValues={{ name: "", email: "", password: "" }}
              validationSchema={SignupSchema}
              onSubmit={(values, { resetForm }) => {
                const newUser = {
                  id: Date.now().toString(),
                  ...values,
                };
                setUsers((prev) => [...prev, newUser]);
                resetForm();
              }}
            >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
              }) => (
                <View>
                  {/* Name Input */}
                  <TextInput
                    style={styles.input}
                    placeholder="Full Name"
                    placeholderTextColor="#888" 
                    onChangeText={handleChange("name")}
                    onBlur={handleBlur("name")}
                    value={values.name}
                  />
                  {errors.name && touched.name && (
                    <Text style={styles.error}>{errors.name}</Text>
                  )}

                  {/* Email Input */}
                  <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#888" 
                    keyboardType="email-address"
                    onChangeText={handleChange("email")}
                    onBlur={handleBlur("email")}
                    value={values.email}
                  />
                  {errors.email && touched.email && (
                    <Text style={styles.error}>{errors.email}</Text>
                  )}

                  {/* Password Input */}
                  <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#888" 
                    secureTextEntry
                    onChangeText={handleChange("password")}
                    onBlur={handleBlur("password")}
                    value={values.password}
                  />
                  {errors.password && touched.password && (
                    <Text style={styles.error}>{errors.password}</Text>
                  )}

                  {/* Submit Button */}
                  <Button title="Add User" onPress={handleSubmit as any} />
                </View>
              )}
            </Formik>

            {/* ✅ User List with Swipe to Delete */}
            <Text style={styles.subTitle}>👥 Registered Users</Text>
            {users.length === 0 ? (
              <Text style={{ textAlign: "center", marginTop: 10 }}>
                No users yet
              </Text>
            ) : (
              <FlatList
                data={users}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <Swipeable
                    renderRightActions={() => (
                      <View style={styles.deleteBox}>
                        <Text
                          style={styles.deleteText}
                          onPress={() => handleDelete(item.id)}
                        >
                          🗑 Delete
                        </Text>
                      </View>
                    )}
                  >
                    <View style={styles.userRow}>
                      <Text style={styles.userText}>
                        {item.name} ({item.email})
                      </Text>
                    </View>
                  </Swipeable>
                )}
              />
            )}
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  error: {
    fontSize: 12,
    color: "red",
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 30,
    marginBottom: 10,
  },
  userRow: {
    backgroundColor: "#f5f5f5",
    padding: 15,
    borderRadius: 8,
    marginBottom: 8,
  },
  userText: {
    fontSize: 16,
  },
  deleteBox: {
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center",
    width: 90,
    borderRadius: 8,
    marginBottom: 8,
  },
  deleteText: {
    color: "white",
    fontWeight: "bold",
    padding: 10,
  },
});
