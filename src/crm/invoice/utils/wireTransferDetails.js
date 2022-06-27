import { StyleSheet, View, Text } from "@react-pdf/renderer";
import { GERMANY, CANADA, USA, INDIA } from "./wireTransferConstants";

const styles = StyleSheet.create({
  wtdContainer: {
    height: "auto",
    // padding: 5,
  },
  wtdHeader: {
    textDecoration: "underline",
  },
});

const WireTransfer = ({ bank }) => {
  return (
    <View style={styles.wtdContainer}>
      <Text style={styles.wtdHeader}>Wire Transfer Details -</Text>
      <Text>Beneficiary Name : {bank?.benficiary_name}</Text>
      <Text>Bank Name : {bank?.bank_name}</Text>
      <Text>Account No : {bank?.account_no}</Text>
      <Text>SWIFT Code : {bank?.swift_code}</Text>
      {bank?.country === "Canada"
        ? CANADA.map((cnd) => (
            <Text key={cnd.name}>
              {cnd.name} : {bank?.[cnd.value]}
            </Text>
          ))
        : bank?.country === "USA"
        ? USA.map((us) => (
            <Text key={us.name}>
              {us.name} : {bank?.[us.value]}
            </Text>
          ))
        : bank?.country === "India"
        ? INDIA.map((ind) => (
            <Text key={ind.name}>
              {ind.name}: {bank?.[ind.value]}
            </Text>
          ))
        : GERMANY.map((ger) => (
            <Text key={ger.name}>
              {ger.name}: {bank?.[ger.value]}
            </Text>
          ))}
    </View>
  );
};

export default WireTransfer;
