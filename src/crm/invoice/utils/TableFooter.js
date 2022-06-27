import { Text, View, StyleSheet } from "@react-pdf/renderer";

const borderColor = "#3778C2";

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    borderColor: "#3778C2",
    borderWidth: 1,
    alignItems: "center",
    height: "auto",
    fontStyle: "bold",
  },
  description: {
    width: "100%",
    height: "auto",
    wordWrap: "breakword",
    // textAlign: "center",
    borderRightColor: borderColor,
    borderRightWidth: 1,
    paddingLeft: 8,
  },
  amountContainer: {
    flexDirection: "row",
    marginTop: 7,
    justifyContent: "flex-end",
  },
});

const TableFooter = ({ extraNotes }) => {
  return (
    <View style={styles.row}>
      <Text style={styles.description}>Extra Notes: {extraNotes}</Text>
    </View>
  );
};

export default TableFooter;
