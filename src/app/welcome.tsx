import { useRef, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
} from "react-native";
import { router } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function WelcomeScreen() {
  const fadeTop = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(40)).current;
  const fadeMid = useRef(new Animated.Value(0)).current;
  const fadeBtn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeTop, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(slideUp, { toValue: 0, duration: 500, useNativeDriver: true }),
      ]),
      Animated.timing(fadeMid, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(fadeBtn, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Top: Logo + Title */}
      <Animated.View
        style={[
          styles.topSection,
          { opacity: fadeTop, transform: [{ translateY: slideUp }] },
        ]}
      >
        <View style={styles.logoCircle}>
          <Image
            source={require("../../assets/bus-icon.png")}
            style={styles.logoIcon}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.title}>Where Is My Bus</Text>
        <Text style={styles.subtitle}>Real-time bus tracking at your fingertips</Text>
      </Animated.View>

      {/* Middle: Illustration area */}
      <Animated.View style={[styles.illustrationArea, { opacity: fadeMid }]}>
        {/* Bus illustration using emoji + decorative elements */}
        <View style={styles.illustrationRow}>
          {/* <Text style={styles.busEmoji}>🚌</Text> */}
          <View style={styles.roadLine} />
          {/* <Text style={styles.pinEmoji}>📍</Text> */}
        </View>
        <View style={styles.cityscape}>
          {[60, 90, 50, 80, 70, 100, 55].map((h, i) => (
            <View
              key={i}
              style={[
                styles.building,
                { height: h, opacity: 0.25 + i * 0.04 },
              ]}
            />
          ))}
        </View>
      </Animated.View>

      {/* Bottom: Start Button */}
      <Animated.View style={[styles.bottomSection, { opacity: fadeBtn }]}>
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => router.push("./home")}
          activeOpacity={0.85}
        >
          <Text style={styles.startText}>Start</Text>
          <Text style={styles.startArrow}>›</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#5BA943",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 60,
    paddingBottom: 50,
  },

  // TOP
  topSection: {
    alignItems: "center",
    gap: 10,
  },
  logoCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#4e9939",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  logoIcon: {
    width: 38,
    height: 38,
    tintColor: "#fff",
  },
  title: {
    marginTop: 8,
    color: "#fff",
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  subtitle: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 15,
    fontWeight: "500",
    textAlign: "center",
    paddingHorizontal: 30,
  },

  // ILLUSTRATION
  illustrationArea: {
    width: "100%",
    alignItems: "center",
    justifyContent: "flex-end",
    flex: 1,
    marginTop: 20,
  },
  illustrationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    gap: 8,
  },
  busEmoji: {
    fontSize: 64,
  },
  roadLine: {
    flex: 1,
    height: 3,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
    marginHorizontal: 4,
  },
  pinEmoji: {
    fontSize: 40,
  },
  cityscape: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 6,
    paddingHorizontal: 20,
    width: "100%",
  },
  building: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    minWidth: 28,
  },

  // BOTTOM
  bottomSection: {
    width: "100%",
    paddingHorizontal: 24,
  },
  startButton: {
    backgroundColor: "#E8A04A",
    borderRadius: 50,
    paddingVertical: 18,
    paddingHorizontal: 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
  startText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
    flex: 1,
    textAlign: "center",
  },
  startArrow: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "700",
    lineHeight: 26,
  },
});