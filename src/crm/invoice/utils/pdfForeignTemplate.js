import { Page, Document, StyleSheet, View, Text } from "@react-pdf/renderer";
import { Image } from "@react-pdf/renderer";
import { AmountToWords, CountryCodes } from "amount-in-words";

import InvoiceTableHeader from "./tableHeader";
import InvoiceTableRow from "./TableRows";
import Address from "./address";

import WireTransfer from "./wireTransferDetails";

import sign from "../../../assets/sign.png";
import PdfHeader from "./pdfHeader";

const atw = new AmountToWords();

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#fff",
    fontFamily: "Helvetica",
    fontSize: 9,
    paddingTop: 30,
    paddingLeft: 30,
    paddingRight: 30,
    lineHeight: 1,
    flexDirection: "column",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    height: 80,
    fontStyle: "bold",
    marginBottom: 10,
  },
  box: {
    minHeight: 80,
    borderColor: "black",
    borderStyle: "dotted",
    borderWidth: 1,
  },
  invoiceNoContainer: {
    textAlign: "right",
    width: "50%",
    padding: 2,
    lineHeight: 1.25,
  },
  invoiceDateContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  invoiceDate: {
    fontSize: 10,
    fontStyle: "bold",
  },
  table: {
    // height: 275,
    border: "1px solid black",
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
  wireTransferContainer: {
    marginTop: 10,
    fontStyle: "bold",
  },
  wireTransferHeader: {
    paddingBottom: 1,
    textDecoration: "underline",
  },
  invoiceContainer: {
    width: 262,
    flexDirection: "row",
  },
  decorationPo: {
    borderBottom: "0.005px solid black",
    padding: 1,
  },
  decoration: {
    borderBottom: "0.5px solid black",
    padding: 1,
  },
  paymentTerms: {
    paddingTop: 50,
    padding: 5,
  },
});

const getNumber = (amount) => {
  let amt = atw.toWords(parseInt(amount), CountryCodes.USD);
  const [amountInWords, _] = amt.split("Rupees");
  return amountInWords;
};

const ForeignTemplate = ({
  invoiceData,
  bankDetails,
  extraNotes,
  countryName,
  poDetails,
}) => {
  const bank = bankDetails?.find((item) => {
    return item.country === countryName;
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <PdfHeader />
        <View style={styles.row}>
          <Address
            name={bank?.benficiary_name}
            addressDetails={bank?.address}
          />
          <View style={[styles.box, styles.invoiceNoContainer]}>
            <View style={styles.invoiceContainer}>
              <View style={{ width: "50%", borderRight: "0.5px solid black" }}>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "center", height: 13 }}>
                    Invoice No:
                  </Text>
                </View>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "center", height: 13 }}>Date:</Text>
                </View>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "center", height: 13 }}>
                    Contact:
                  </Text>
                </View>
              </View>
              <View style={{ width: "100%" }}>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "center", height: 13 }}>
                    {invoiceData?.invoice_number}
                  </Text>
                </View>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "center", height: 13 }}>
                    {invoiceData?.invoice_date}
                  </Text>
                </View>
                <View style={styles.decoration}>
                  <Text style={{ textAlign: "center", height: 13 }}>
                    {poDetails.report_to}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.row}>
          <Address
            name={invoiceData?.customer}
            addressDetails={poDetails.consignee}
            customer
          />
           <View style={[styles.box, styles.invoiceNoContainer]}>
            <View style={styles.invoiceContainer}>
              <View style={{ width: "50%", borderRight: "0.005px solid black" }}>
                <View style={styles.decorationPo}>
                  <Text style={{ textAlign: "center", height: 13 }}>
                  PO No :
                  </Text>
                </View>
                <View style={styles.decorationPo}>
                  <Text style={{ textAlign: "center", height: 13 }}> PO Date :</Text>
                </View>
                <View style={styles.decorationPo}>
                  <Text style={{ textAlign: "center", height: 13 }}>
                  Rep : 
                  </Text>
                </View>
              </View>
              <View style={{ width: "100%" }}>
                <View style={styles.decorationPo}>
                  <Text style={{ textAlign: "left", height: 13 }}>
                  {poDetails.po_no}
                  </Text>
                </View>
                <View style={styles.decorationPo}>
                  <Text style={{ textAlign: "left", height: 13 }}>
                  {poDetails?.issue_date}
                  </Text>
                </View>
                <View style={styles.decorationPo}>
                  <Text style={{ textAlign: "left", height: 13 }}>
                  {poDetails?.consignee_email}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          {/* <View style={[styles.box, styles.invoiceNoContainer]}>
            <View style={styles.invoiceDateContainer}>
              <Text>PO No. : {poDetails.po_no}</Text>
            </View>
            <View style={styles.invoiceDateContainer}>
              <Text>
                PO Date :
                <Text style={styles.invoiceDate}> {poDetails?.issue_date}</Text>
              </Text>
            </View>
            <View style={styles.invoiceDateContainer}>
              <Text>Rep. : {poDetails?.consignee_email}</Text>
            </View>
          </View> */}
        </View>
        <View style={styles.table}>
          <InvoiceTableHeader
            rate_per_unit={poDetails?.rate_per_unit}
            currency={invoiceData?.currency}
          />
          <InvoiceTableRow
            items={invoiceData?.designer}
            description={poDetails?.service_description}
            extraNotes={extraNotes}
            notes={invoiceData?.notes}
          />
        </View>
        <View style={styles.rowTableBottomContent}>
          <View style={styles.amountInWords}>
            <Text>Amount in Words</Text>
            <Text>
              {countryName === "Germany" ? "Euro" : "US Dollar"}{" "}
              {getNumber(invoiceData?.total_amount)}Only
            </Text>
          </View>
          <View style={styles.totalContainer}>
            <View style={styles.amountContainer}>
              <Text>Net Amount:</Text>
              <Text>{invoiceData?.net_amount}</Text>
            </View>
            {invoiceData?.region === "India" &&
              invoiceData?.invoice_type === "Export" &&
              countryName === "India" && (
                <>
                  <View style={styles.amountContainer}>
                    <Text>CGST: </Text>
                    <Text>{invoiceData?.no_tax}</Text>
                  </View>
                  <View style={styles.amountContainer}>
                    <Text>SGST: </Text>
                    <Text>{invoiceData?.no_tax}</Text>
                  </View>
                  <View style={styles.amountContainer}>
                    <Text>IGST: </Text>
                    <Text>{invoiceData?.no_tax}</Text>
                  </View>
                </>
              )}
            {invoiceData?.region === "Canada" &&
            invoiceData?.invoice_type === "Domestic"
              ? countryName === "Canada" && (
                  <View style={styles.amountContainer}>
                    <Text>HST: {invoiceData?.hst}%</Text>
                    <Text>
                      {(
                        (invoiceData?.net_amount * invoiceData.hst) /
                        100
                      ).toFixed(2)}
                    </Text>
                  </View>
                )
              : countryName === "Canada" && (
                  <View style={styles.amountContainer}>
                    <Text>HST: </Text>
                    <Text>{invoiceData?.no_tax}</Text>
                  </View>
                )}
            {invoiceData?.region === "Germany" &&
            invoiceData?.invoice_type === "Domestic"
              ? countryName === "Germany" && (
                  <View style={styles.amountContainer}>
                    <Text>VAT:{invoiceData?.vat}%</Text>
                    <Text>
                      {(
                        (invoiceData?.net_amount * invoiceData.vat) /
                        100
                      ).toFixed(2)}
                    </Text>
                  </View>
                )
              : countryName === "Germany" && (
                  <View style={styles.amountContainer}>
                    <Text>VAT:</Text>
                    <Text style={styles.totalAmountContent}>
                      {invoiceData?.no_tax}
                    </Text>
                  </View>
                )}
            {countryName === "USA" && invoiceData?.region === "USA" && (
              <View style={styles.amountContainer}>
                <Text>UST: </Text>
                <Text>{invoiceData?.no_tax}</Text>
              </View>
            )}
            <View style={styles.amountContainer}>
              <Text>Total Amount:</Text>
              <Text>{invoiceData?.total_amount}</Text>
            </View>
          </View>
        </View>
        <View style={{ marginTop: 20 }}>{/* <Text>{extraNotes}</Text> */}</View>
        <View style={styles.row}>
          <View style={styles.down}>
            {countryName === "Canada" && <Text>HST - {bank?.hst_no}</Text>}
            {countryName === "Germany" && <Text>UST ID - {bank?.ust_id}</Text>}
            {countryName === "USA" && <Text>EIN - {bank?.ein}</Text>}
            {countryName === "India" && (
              <>
                <Text>PAN No - {bank?.pan_no}</Text>
                <Text>GSTIN - {bank?.gstin_no}</Text>
                <Text>State - Karnataka, State Code: 29</Text>
                <Text>SAC - {bank?.sac_no}</Text>
                <Text>MSMED - {bank?.msmed_no}</Text>
              </>
            )}
            <Text style={{ paddingTop: 20 }}>
              Payment Terms : {invoiceData?.payment_terms}
            </Text>
          </View>
          <View style={styles.signatoryContianer}>
            <View style={styles.invoiceDateContainer}>
              <Text>
                {
                  bankDetails?.find((item) => {
                    return item.country === countryName;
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
        <WireTransfer bank={bank} />
      </Page>
    </Document>
  );
};

export default ForeignTemplate;
