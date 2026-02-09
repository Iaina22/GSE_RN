// app/Register.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  ScrollView,
} from "react-native";

export default function Register() {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    adresse: "",
    cin: "",
    sexe: "",
    age: "",
    email: "",
    tel: "",
    mdp: "",
    conf_mdp: "",
  });

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = () => {
    console.log("Form submitted:", form);
  };

  return (
    <ImageBackground
      source={require("../assets/images/iko.jpeg")}
      style={styles.background}
        resizeMode="contain"
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Inscription</Text>

        <TextInput
          style={styles.input}
          placeholder="Nom"
          value={form.nom}
          onChangeText={(text) => handleChange("nom", text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Prénom"
          value={form.prenom}
          onChangeText={(text) => handleChange("prenom", text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Adresse"
          value={form.adresse}
          onChangeText={(text) => handleChange("adresse", text)}
        />
        <TextInput
          style={styles.input}
          placeholder="CIN"
          value={form.cin}
          onChangeText={(text) => handleChange("cin", text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Sexe"
          value={form.sexe}
          onChangeText={(text) => handleChange("sexe", text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Age"
          keyboardType="numeric"
          value={form.age}
          onChangeText={(text) => handleChange("age", text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          value={form.email}
          onChangeText={(text) => handleChange("email", text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Téléphone"
          keyboardType="phone-pad"
          value={form.tel}
          onChangeText={(text) => handleChange("tel", text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Mot de passe"
          secureTextEntry
          value={form.mdp}
          onChangeText={(text) => handleChange("mdp", text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Confirmer mot de passe"
          secureTextEntry
          value={form.conf_mdp}
          onChangeText={(text) => handleChange("conf_mdp", text)}
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>S'inscrire</Text>
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
       width: 300, // na percentage, ex: '90%'
    height: 200, // refesina araka ny ilaina
    alignSelf: 'center'
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 20,
  },
  input: {
    width: "80%",
    backgroundColor: "rgba(255,255,255,0.8)",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    borderColor: "#110f0f",
  },
  button: {
    backgroundColor: "#110f0f",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
