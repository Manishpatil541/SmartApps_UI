import { Text, View, StyleSheet } from "@react-pdf/renderer";

const borderColor = "black";
const styles = StyleSheet.create({
  container: {
    height: 24,
    color: "black",
    flexDirection: "row",
    textAlign: "center",
    fontStyle: "bold",
    backgroundColor: "#BFE1FF",
    borderBottomWidth: 1,
    borderBottomColor: borderColor,
  },
  noOfUnit: {
    height: 22,
    width: "15%",
    borderRightColor: borderColor,
    borderRightWidth: 1,
    paddingTop: 5,
  },
  description: {
    paddingTop: 5,
    height: 22,
    width: "55%",
    borderRightColor: borderColor,
    borderRightWidth: 1,
  },
  rate: {
    paddingTop: 5,
    height: 22,
    width: "15%",
    borderRightColor: borderColor,
    borderRightWidth: 1,
  },
  amount: {
    paddingTop: 5,
    height: 22,
    width: "15%",
  },
});

const InvoiceTableHeader = ({ rate_per_unit, currency }) => {
  const unitType =
    rate_per_unit === "Per Hour"
      ? "No. of Hrs."
      : rate_per_unit === "Per Day"
      ? "No. of Days."
      : rate_per_unit === "Per Month"
      ? "No. of Months."
      : "No. of Units";

  const currencySymbol =
    currency === "INR"
      ? "Amount (Rs.) "
      : currency === "USD"
      ? "Amount ($)"
      : "Amount (€)";

  return (
    <View style={styles.container}>
      <Text style={styles.description}>Description</Text>
      <Text style={styles.noOfUnit}>{unitType} </Text>
      <Text style={styles.rate}>Unit / Rate</Text>
      <Text style={styles.amount}>{currencySymbol}</Text>
    </View>
  );
};

export default InvoiceTableHeader;
