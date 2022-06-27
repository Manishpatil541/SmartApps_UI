import { StyleSheet, View, Text } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  container: {
    textAlign: "left",
    width: "50%",
    padding: 2,
    marginRight: 2,
    lineHeight: 1.25,
  },
  box: {
    minHeight: 80,
    borderColor: "black",
    borderStyle: "dotted",
    borderWidth: 1,
  },
  header: {
    fontWeight: "bolder",
    fontSize: 12,
  },
});

const Address = ({ name, addressDetails, customer }) => {
  return (
    <View style={[styles.box, styles.container]}>
      {customer ? <Text>Customer</Text> : null}
      <Text style={styles.header}>{name}</Text>
      <Text style={styles.address}>{addressDetails}</Text>
    </View>
  );
};

export default Address;
