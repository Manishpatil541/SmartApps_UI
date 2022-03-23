import { StyleSheet, View, Text } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  addressContainer: {
    width: "70%",
    borderRight: "1px solid black",
  },
  row: {
    flexDirection: "row",
    height: 75,
  },
  nameContainer: {
    width: "60%",
    borderRight: "1px solid black",
  },
  gstContainer: {
    width: "40%",
  },
  companyTitle: {
    fontSize: 12,
    left: 2,
  },
  address: {
    left: 2,
    fontSize: 10,
  },
  gst: {
    padding: 2,
    borderBottom: "1px solid black",
  },
});

const Address = ({ address, companyName, gst, state, stateCode }) => {
  return (
    <>
      <View style={styles.addressContainer}>
        <View style={styles.row}>
          <View style={styles.nameContainer}>
            <Text style={styles.companyTitle}>{companyName}</Text>
            <Text style={styles.address}>{address}</Text>
          </View>
          <View style={[styles.gstContainer, { flexDirection: "row" }]}>
            <View style={{ width: "40%" }}>
              <Text style={[styles.gst, { textAlign: "right", height: 16 }]}>
                GST:
              </Text>
              <Text style={[styles.gst, { textAlign: "right", height: 16 }]}>
                State:{" "}
              </Text>
              <Text style={[styles.gst, { textAlign: "right", height: 16 }]}>
                State Code:
              </Text>
            </View>
            <View style={{ width: "60%" }}>
              <Text style={[styles.gst, { textAlign: "left", height: 16, paddingLeft: 5 }]}>
                {gst}
              </Text>
              <Text style={[styles.gst, { textAlign: "left", height: 16 , paddingLeft: 5}]}>
                {state}
              </Text>
              <Text style={[styles.gst, { textAlign: "left", height: 16 , paddingLeft: 5}]}>
                {stateCode}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </>
  );
};
export default Address;
