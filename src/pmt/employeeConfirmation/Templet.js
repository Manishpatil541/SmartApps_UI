import { Page, Document, StyleSheet, View, Text } from "@react-pdf/renderer";
import { Image } from "@react-pdf/renderer";
import { AmountToWords, CountryCodes } from "amount-in-words";


// const atw = new AmountToWords();


// const getNumber = (amount) => {
//   let amt = atw.toWords(parseInt(amount), CountryCodes.USD);
//   // console.log(amt)
//   const [amountInWords, _] = amt.split("Rupees");
//   return amountInWords;
// };


const styles = StyleSheet.create({
  page: {
    backgroundColor: "#fff",
    fontFamily: "Helvetica",
    fontSize: 9,
    paddingTop: 5,
    paddingLeft: 30,
    paddingRight: 30,
    lineHeight: 1,
    flexDirection: "column",
  },
  row: {
    height: 60,
    flexDirection: "row",
    lineHeight: 1.25,
  },
  box: {
    minHeight: 75,
    borderColor: "black",
    borderWidth: 1,
    marginBottom: 2,
  },
  name: {
    fontSize: 11,
    paddingLeft: 2,
    width: "100%",
    borderBottom: "1px solid black",
  },
  decoration: {
    borderBottom: "1px solid black",
    padding: 1,
  },
  invoiceContainer: {
    width: 160,
    flexDirection: "row",
  },
  table: {
    // height: 300,
    border: "1px solid black",
    marginTop: 2,
  },
  rowTableBottomContent: {
    flexDirection: "row",
    alignItems: "center",
    height: 50,
    fontStyle: "bold",
  },
  amountInWords: {
    width: "70%",
  },
  totalContainer: {
    width: "30%",
  },
  amountContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  signatoryContianer: {
    borderColor: "black",
    borderStyle: "dotted",
    borderWidth: 1,
    width: "50%",
    padding: 1,
    textAlign: "center",
  },
  sign: {
    width: 100,
    height: 40,
    float: "right",
  },
  down: {
    width: "50%",
    marginBottom: 10,
  },
  invoiceDateContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
});

const IndiaTemplate = () => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* <PdfHeader /> */}
        <View>
          <Text>Declaration:</Text>
          <Text style={{ fontSize: 8 }}>
            Please note that our company is Registered under MSMED act. any
            delayed payment will attract interest as per MSMED act.
          </Text>
          <Text style={{ marginTop: 2, fontSize: 8 }}>
            Cheque/DD should be issued in favor of "Smart Enovations (India)
            Private Limited"
          </Text>
          <Text style={{ textDecoration: "underline", marginTop: 5 }}>
            You can also make through EFT mode using the following account
            details:
          </Text>
         
          <Text style={{ marginTop: 5, fontSize: 7, fontStyle: "bold" }}>
            Regd Office: D2, No.99,100, 3rd Floor, MSM Plaza, Outer Ring Road,
            Bengaluru-560043. Tel: 080 2545 9772/73
          </Text>
          <Text style={{ fontSize: 7, fontStyle: "bold" }}>
            CIN: U74900KA2011PTC061190 Email: info@smartenovations.com Website:
            www.smartenovations.com
          </Text>
        </View>
      </Page>
    </Document>
  );
};

export default IndiaTemplate;
