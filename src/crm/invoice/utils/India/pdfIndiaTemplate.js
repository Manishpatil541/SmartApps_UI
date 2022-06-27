import { Page, Document, StyleSheet, View, Text } from "@react-pdf/renderer";
import { Image } from "@react-pdf/renderer";
import { AmountToWords, CountryCodes } from "amount-in-words";

import PdfHeader from "../pdfHeader";
import sign from "../../../../assets/sign.png";
import Address from "./Address";
import InvoiceTableHeader from "../tableHeader";
import InvoiceTableRow from "../TableRows";

const atw = new AmountToWords();


const getNumber = (amount) => {
  let amt = atw.toWords(parseInt(amount), CountryCodes.USD);
  // console.log(amt)
  const [amountInWords, _] = amt.split("Rupees");
  return amountInWords;
};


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

const IndiaTemplate = ({ invoiceData, poDetails, bankDetails, extraNotes }) => {
  const fromAddress = bankDetails.find((bD) => bD.country === "India");
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <PdfHeader />
        <View style={styles.box}>
          <Text style={styles.name}>Invoice To</Text>
          <View style={styles.row}>
            <Address
              companyName={poDetails?.customer}
              address={poDetails?.invoice_to}
              gst={poDetails?.vendor_gstn}
              state={poDetails?.vendor_state}
              stateCode={poDetails?.vendor_state_code}
            />
            <View style={styles.invoiceContainer}>
              <View style={{ width: "30%" }}>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "right", height: 13 }}>
                    Invoice No:
                  </Text>
                </View>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "right", height: 13 }}>Date:</Text>
                </View>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "right", height: 13 }}>
                    Contact:
                  </Text>
                </View>
              </View>
              <View style={{ width: "70%" }}>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "left", height: 13, paddingLeft: 5 }}>
                    {invoiceData?.invoice_number}
                  </Text>
                </View>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "left", height: 13, paddingLeft: 5 }}>
                    {invoiceData?.invoice_date}
                  </Text>
                </View>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "left", height: 13, paddingLeft: 5 }}>
                    {poDetails?.report_to}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.box}>
          <Text style={styles.name}>Consignee To</Text>
          <View style={styles.row}>
            <Address
              companyName={poDetails?.customer}
              address={poDetails?.consignee}
              gst={poDetails?.consignee_gstn}
              state={poDetails?.consignee_state}
              stateCode={poDetails?.consignee_state_code}
            />
            <View style={styles.invoiceContainer}>
              <View style={{ width: "30%"}}>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "right", height: 13 }}>Po No: </Text>
                </View>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "right", height: 13 }}>Date: </Text>
                </View>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "right", height: 13 }}>Rep: </Text>
                </View>
              </View>
              <View style={{ width: "70%" }}>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "left", height: 13, paddingLeft: 5 }}>
                    {poDetails?.po_no}
                  </Text>
                </View>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "left", height: 13, paddingLeft: 5 }}>
                    {poDetails?.issue_date}
                  </Text>
                </View>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "left", height: 13, paddingLeft: 5 }}>
                    {poDetails?.consignee_email}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.box}>
          <Text style={styles.name}>From</Text>
          <View style={styles.row}>
            <Address
              companyName={fromAddress?.benficiary_name}
              address={fromAddress?.address}
              gst={fromAddress?.gstin_no}
              state="Karnataka"
              stateCode="29"
            />
          </View>
        </View>
        <View style={styles.table}>
          <InvoiceTableHeader
            rate_per_unit={poDetails?.rate_per_unit}
            currency={invoiceData?.currency}
          />
          <InvoiceTableRow
            items={invoiceData?.designer}
            description={poDetails?.service_description}
            // extraNotes={extraNotes}
            notes={invoiceData?.notes}
          />
         
        </View>
        <View style={styles.rowTableBottomContent}>
          <View style={styles.amountInWords}>
            <Text>Amount in Words</Text>
            <Text>Rupees {getNumber(invoiceData?.total_amount)}Only</Text>
          </View>
          <View style={styles.totalContainer}>
            <View style={styles.amountContainer}>
              <Text>Net Amount:</Text>
              <Text>{invoiceData?.net_amount}</Text>
            </View>
            {invoiceData?.within_state ? (
              <>
                <View style={styles.amountContainer}>
                  <Text>CGST: {invoiceData?.cgst}%</Text>
                  <Text>
                    {((invoiceData?.net_amount * invoiceData?.cgst) / 100).toFixed(2)}
                  </Text>
                </View>
                <View style={styles.amountContainer}>
                  <Text>SGST: {invoiceData?.sgst}%</Text>
                  <Text>
                    {((invoiceData?.net_amount * invoiceData?.sgst) / 100).toFixed(2)}
                  </Text>
                </View>
              </>
            ) : (
              <View style={styles.amountContainer}>
                <Text>IGST: {invoiceData?.igst}%</Text>
                <Text style={styles.totalAmountContent}>
                  {((invoiceData?.net_amount * invoiceData?.igst) / 100).toFixed(2)}
                </Text>
              </View>
            )}
            <View style={styles.amountContainer}>
              <Text>Total Amount:</Text>
              <Text>{invoiceData?.total_amount}</Text>
            </View>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.down}>
            <Text>PAN No: {fromAddress?.pan_no}</Text>
            <Text>GSTIN: {fromAddress?.gstin_no}</Text>
            <Text>MSMED: {fromAddress?.msmed_no}</Text>
            <Text>HSN/SAC No: {fromAddress?.hsn_no}</Text>
            <Text style={{ paddingTop: 3}}>Payment Terms : {invoiceData?.payment_terms}</Text>
          </View>
          <View style={styles.signatoryContianer}>
            <View style={styles.invoiceDateContainer}>
              <Text>
                For{" "}
                {
                  bankDetails?.find((item) => {
                    return item.country === "India";
                  })?.benficiary_name
                }
              </Text>
            </View>
            <View style={styles.invoiceDateContainer}>
              {invoiceData?.scanned_signature ? (
                <Image style={styles.sign} src={sign} />
              ) : (
                <View style={{ height: 50 }}>
                  <Text> </Text>
                </View>
              )}
            </View>
            <View style={styles.invoiceDateContainer}>
              <Text>Authorised Signatory</Text>
            </View>
          </View>
        </View>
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
          <Text style={{ marginTop: 2 }}>
            Beneficiary Name: {fromAddress?.benficiary_name}
          </Text>
          <Text>Bank Name: {fromAddress?.bank_name}</Text>
          <Text>Account No.: {fromAddress?.account_no}</Text>
          <Text>
            MICR : {fromAddress?.micr} / IFSC code (for RTGS):{" "}
            {fromAddress?.ifs_code}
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
