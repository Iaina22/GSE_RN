
import React, { useRef, useState, useEffect } from "react";
import { Video } from 'expo-av';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Animated,
} from "react-native";
import { useRouter } from 'expo-router';

export default function Home() {
const router = useRouter();
  const goToInscription = () => router.push("/Register");

  const goToConnexion = () => router.push("/Login");

  const [showMenu, setShowMenu] = useState(false);

  const scrollViewRef = useRef(null);
  const salleRef = useRef(null);
  const materielRef = useRef(null);
  const reservationRef = useRef(null);
  const contactRef = useRef(null);

  const scrollTo = (ref) => {
    ref.current?.measureLayout(scrollViewRef.current, (x, y) => {
      scrollViewRef.current.scrollTo({ y, animated: true });
      setShowMenu(false);
    });
  };

  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -15,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const salles = [
    { name: "Mariage", image: require("../assets/images/vi.jpg") },
    { name: "Fiançailles", image: require("../assets/images/fi.jpg") },
    { name: "Baptême", image: require("../assets/images/batemi.jpg") },
    { name: "Réunion", image: require("../assets/images/fivorin.jpg") },
  ];

  const materiels = [
    { name: "Les assiettes", image: require("../assets/images/roa.jpg") },
    { name: "Sonorisation", image: require("../assets/images/telo.jpg") },
    { name: "Table, chaise", image: require("../assets/images/table.jpg") },
  ];

  const [materielIndex, setMaterielIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMaterielIndex((prev) => (prev + 1) % materiels.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => setShowMenu(!showMenu)}>
          <Text style={styles.logo}>GSE</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={goToConnexion}>
          <Text style={styles.connexionBtn}>Connexion</Text>
        </TouchableOpacity>

        {showMenu && (
          <View style={styles.menu}>
            <TouchableOpacity onPress={() => scrollTo(salleRef)}>
              <Text style={styles.menuItem}>Salle</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => scrollTo(materielRef)}>
              <Text style={styles.menuItem}>Matériel</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => scrollTo(reservationRef)}>
              <Text style={styles.menuItem}>Réservation</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => scrollTo(contactRef)}>
              <Text style={styles.menuItem}>Contact</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <ScrollView ref={scrollViewRef}>
        <View style={styles.vitreSection}>
          <Video
            source={require("../assets/images/video.mp4")}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
            shouldPlay
            isLooping
            isMuted
          />
          <View style={styles.overlay}>
            <Text style={styles.title}>GSE</Text>
            <Text style={styles.text}>
              GSE est une application qui vous aide à la recherche de salles pour
              vos événements. On a des salles à louer et nous pouvons organiser
              vos événements de A à Z.
            </Text>

            <TouchableOpacity
              style={styles.inscriptionBtn}
              onPress={goToInscription}
            >
              <Text style={{ color: "white" }}>S'inscrire</Text>
            </TouchableOpacity>

            <Animated.Image
              source={require("../assets/images/envoi.png")}
              style={[styles.image, { transform: [{ translateY: floatAnim }] }]}
            />
          </View>
        </View>

        <View ref={salleRef} style={styles.section}>
          <Text style={styles.sectionTitle}>Quelle salle cherchez-vous ?</Text>
          {salles.map((salle) => (
            <View key={salle.name} style={styles.salleBox}>
              <Text style={styles.legend}>{salle.name}</Text>
              <Image source={salle.image} style={styles.salleImage} />
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Offre</Text>
          {["Offre standard", "Offre premium", "Offre en plain air", "Offre prestige"].map((o) => (
            <View key={o} style={styles.offreItem}>
              <Text style={styles.offreText}>{o}</Text>
            </View>
          ))}
        </View>

        <View ref={materielRef} style={styles.section}>
          <Text style={styles.sectionTitle}>Voir les matériels utilisés</Text>
          <Text style={styles.legend}>{materiels[materielIndex].name}</Text>
          <Image
            source={materiels[materielIndex].image}
            style={styles.materielImage}
          />
          <Text style={styles.paragraph}>
            On a beaucoup de partenaires et beaucoup de matériels si vous louez
            des salles chez nous. En plus, nous pouvons organiser vos événements
            de A à Z.
          </Text>
        </View>

        <View ref={reservationRef} style={styles.section}>
          <Text style={styles.sectionTitle}>Réserver dès maintenant</Text>
          <View style={styles.row}>
            <Image
              source={require("../assets/images/linge.jpg")}
              style={styles.leftImage}
            />
            <View style={styles.rightText}>
              <Text style={styles.paragraph}>
                Réservez votre salle en toute simplicité avec notre application.
                Nous traitons vos demandes dans les 24h minimum.
              </Text>
            </View>
          </View>
        </View>

        <View ref={contactRef} style={styles.section}>
          <Text style={styles.sectionTitle}>CONTACT</Text>
          <Text style={styles.contact}>+261 34 567 78</Text>
          <Text style={styles.contact}>gsemada@gmail.com</Text>
          <Text style={styles.contact}>www.gse.com</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#dbd5cc9d" },
  navbar: {
    height: 60,
    backgroundColor: "#6cb4f0",
    justifyContent: "center",
    paddingHorizontal: 15,
  },
  logo: { color: "white", fontSize: 22, fontWeight: "bold" },
  connexionBtn: {
    position: "absolute",
    right: 15,
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    marginTop:-15,
  },
  menu: { position: "absolute", width: 100, top: 60, padding: 10 },
  menuItem: {
    color: "white",
    fontSize: 16,
    backgroundColor: "black",
    width: 100,
    paddingVertical: 8,
  },
  vitreSection: { height: 400 },
  overlay: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 40, color: "blue", fontWeight: "bold" },
  text: { color: "white", width: 200, marginVertical: 10 },
  inscriptionBtn: {
    backgroundColor: "#110f0f",
    paddingHorizontal: 20,
    width: 100,
    paddingVertical: 10,
    borderRadius: 5,
    marginTop: 15,
  },
  image: { width: 50, height: 50, marginTop: 10 },
  section: { padding: 20 },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 50,
    color: "blue",
    marginBottom: 10,
  },
  salleBox: { marginBottom: 15 },
  salleImage: { width: "100%", height: 200, borderRadius: 10 },
  legend: { fontSize: 16, marginBottom: 5 },
  offreItem: { backgroundColor: "#82cefaff", padding: 15, borderRadius: 8, marginBottom: 10 },
  offreText: { fontSize: 16 },
  materielImage: { width: "100%", height: 200, borderRadius: 10 },
  row: { flexDirection: "row", alignItems: "center" },
  leftImage: { width: 120, height: 120, borderRadius: 10 },
  rightText: { flex: 1, paddingLeft: 10 },
  paragraph: { fontSize: 14 },
  contact: { marginLeft: 70, fontSize: 20, paddingBottom: 10 },
});
