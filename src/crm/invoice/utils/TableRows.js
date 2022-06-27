import { Text, View, StyleSheet } from "@react-pdf/renderer";
import { style } from "d3";

const borderColor = "#3778C2";

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    // borderBottomColor: "black",
    // borderBottomWidth: 1,
    alignItems: "center",
    textAlign: "center",
    fontStyle: "bold",
    verticalAlign: "top",
  },
  noOfUnitsContainer: {
    width: "15%",
    borderRightColor: borderColor,
    borderRightWidth: 1,
    
  },
  noOfUnits: {
    height: "auto",
  
  },
  descriptionContainer: {
    width: "55%",
    wordWrap: "breakword",
    borderRightColor: borderColor,
    borderRightWidth: 1,
    paddingLeft: 8,
    paddingRight: 8,
    paddingTop: 8,
    // verticalAlign: "top"
  },
  servicedescription: {
    width: "55%",
    wordWrap: "breakword",
    borderRightColor: borderColor,
    borderRightWidth: 0,
    paddingLeft: 8,
    paddingRight: 8,
    paddingTop: 8,
    paddingBottom: 15
  },

  description: {
   
    height: "auto",
  },
  rateContainer: {
    width: "15%",
    borderRightColor: borderColor,
    borderRightWidth: 1,
    paddingRight: 8,
  },
  rate: {
    height: "auto",
  
  },
  amountContainer: {
    width: "15%",
    paddingRight: 8,
  },
  amount: {
    height: "auto",
   
  },
  notes: {
    height: "auto",
    verticalalign: "bottom",
    margin: 3,
    // alignItems: "flexend"
    alignContent: "flex-end"
    
  },
});

const InvoiceTableRow = ({ items, description, notes }) => {
  
  const rows = items?.map((item, idx) => (
    <View key={idx} style={[styles.row, { height: 40 }]}>
      <View style={styles.descriptionContainer}>
        <Text style={styles.description}>
          {item.designer_name}
          </Text>
      </View>
      <View style={styles.noOfUnitsContainer}>
        <Text style={styles.noOfUnits}>{item.no_of_units}</Text>
      </View>
      <View style={styles.rateContainer}>
        <Text style={styles.rate}>{item.rate}</Text>
      </View>
      <View style={styles.amountContainer}>
        <Text style={styles.amount}>{item.amount}</Text>
      </View>
    </View>
  ));

  return (
    <>
      <Text style={[styles.servicedescription]}>Service Description: {description} </Text>
      {rows}
      <View style={[styles.row, { height: 50}]}>
      </View>
      <Text style={styles.notes}>Notes: {notes}</Text>
      
    </>
  );
};

export default InvoiceTableRow;
