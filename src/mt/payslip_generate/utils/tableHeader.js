import { StyleSheet, View, Text, Image } from "@react-pdf/renderer";
import logo from "../../../assets/smartenovations.png";

const styles = StyleSheet.create({
  rowTop: {
    flexDirection: "row",
    alignItems: "center",
    height: 45,
    fontStyle: "bold",
    marginBottom: 10,
  },
  logo: {
    width: 50,
    height: 40,
    alignItems: "flex-end",
  },
  titleContainer: {
    width: "70%",
    textAlign: "center",
  },
  reportTitle: {
    color: "#3778C2",
    letterSpacing: 3,
    marginLeft: 60,
    fontSize: 10,
    textAlign: "center",
    textTransform: "uppercase",
  },
});

const PdfHeader = () => {
  return (
    <View style={styles.rowTop}>
      <Image style={styles.logo} src={logo} />
      <View style={styles.titleContainer}>
        <Text style={styles.reportTitle}>Smart Enovations India Pvt Ltd</Text>
      </View>
    </View>
  );
};

export default PdfHeader;