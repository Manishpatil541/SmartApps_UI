import React, { useState, useEffect } from 'react';
import { Page, Document, StyleSheet, View, Text } from "@react-pdf/renderer";
import { Image } from "@react-pdf/renderer";
import { AmountToWords } from "amount-in-words";
import PdfHeader from "./tableHeader";
import PaySlipService from "../service";


const atw = new AmountToWords();
const payslipservice = new PaySlipService();
const borderColor = "black";

const styles = StyleSheet.create({
    page: {
        // flexDirection: 'column',
        backgroundColor: "#fff",
        fontFamily: "Helvetica",
        fontSize: 12,
        paddingTop: 30,
        paddingLeft: 30,
        paddingRight: 30,
        lineHeight: 1,
    },
    footer: {
        margin: 10,
        padding: 10,
        textAlign: "center",
        flexGrow: 1,
        fontSize: 8,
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
        borderStyle: "solid",
        borderWidth: 1.5,
        flexDirection: "row",
    },
    LeftContainer: {
        width: "50%",
        padding: 2,
        lineHeight: 1.25,
        float: "left",
        padding: 15,
    },
    RightContainer: {
        width: "50%",
        padding: 2,
        lineHeight: 1.25,
        float: "right",
        padding: 15,
    },
    row1: {
        flexDirection: "row",
        borderBottomColor: "black",
        borderBottomWidth: 1,
        alignItems: "center",
        textAlign: "center",
        fontStyle: "bold",
    },
    headerBody: {
        flexDirection: "row",
        borderColor: "black",
        borderStyle: "solid",
        borderWidth: 1.5,
        height: 250,
        backgroundColor: "#fff",
        fontFamily: "Helvetica",
        fontSize: 9,
        paddingTop: 10,
        paddingLeft: 20,
    },
    column: {
        float: "left",
        width: "25%",
    },
    container: {
        height: 250,
        color: "black",
        flexDirection: "row",
        textAlign: "center",
        fontStyle: "bold",
        backgroundColor: "#fff",
        borderBottomWidth: 1,
        borderBottomColor: borderColor,
        fontSize: 14,
    },
    noOfUnit: {
        height: 250,
        width: "25%",
        borderRightColor: borderColor,
        borderRightWidth: 1,
        paddingTop: 5,
    },
    BodyPdf: {
        paddingTop: 5,
        height: 250,
        width: "30%",
        borderRightColor: borderColor,
        borderRightWidth: 1,
        textAlign: "center",
        fontSize: 12,
        borderBottomColor: borderColor,
        borderBottomWidth: 1,
    },
    earnings: {
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: "#fff",
        height: 30,
    },
    deductions: {
        paddingTop: 5,
        height: 250,
        width: "25%",
        borderRightColor: borderColor,
        borderRightWidth: 1,
    },
    amount: {
        paddingTop: 5,
        height: 250,
        width: "20%",
    },
    calculations: {
        height: 80,
        borderWidth: 1.5,
        borderColor: borderColor,
        paddingTop: 20,
        paddingLeft: 20,
        float: "left",
        lineHeight: 2,
    },
    words: {
        height: 50,
        borderWidth: 1.5,
        borderColor: borderColor,
        paddingTop: 20,
        paddingLeft: 20,
    }
});


const getNumber = (amount) => {
    let amt = atw.toWords(parseInt(amount));
    const [amountInWords, _] = amt.split("Rupees");
    return amountInWords;
};

const PdfTemplate = ({ data }) => {
    return (
        <>
            <Document>
                <Page size="A4" style={styles.page}>
                    <PdfHeader />
                    <View style={styles.box}>
                        <View style={styles.LeftContainer}>
                            <View>
                                <Text style={{ textAlign: "left", height: 18 }}>
                                    Employee Name  :  {data?.employee_name}
                                </Text>
                            </View>
                            <View>
                                <Text style={{ textAlign: "left", height: 18 }}>
                                    Employee No        :    {data?.employee_id}
                                </Text>
                            </View>
                            <View>
                                <Text style={{ textAlign: "left", height: 18 }}>Month                    :   {data?.pay_month_year}</Text>
                            </View>
                            <View>
                                <Text style={{ textAlign: "left", height: 18 }}>Grade                    :   {data?.grade}</Text>
                            </View>
                            <View>
                                <Text style={{ textAlign: "left", height: 18 }}>
                                    Days to pay          :     30
                                </Text>
                            </View>
                            <View>
                                <Text style={{ textAlign: "left", height: 18 }}>
                                    date Of Joining     : {data?.joining_datate}
                                </Text>
                            </View>
                            <View>
                                <Text style={{ textAlign: "left", height: 18 }}>Bank                     :      AXIS BANK</Text>
                            </View>

                        </View>
                        <View style={styles.LeftContainer}>
                            <View>
                                <Text style={{ textAlign: "left", height: 18 }}>
                                    Bank Account No : {data?.acc_no}
                                </Text>
                            </View>
                            <View>
                                <Text style={{ textAlign: "left", height: 18 }}>PAN No : {data?.pan_no}</Text>
                            </View>
                            <View>
                                <Text style={{ textAlign: "left", height: 18 }}>PF No : {data?.pf_no}</Text>
                            </View>
                            <View>
                                <Text style={{ textAlign: "left", height: 18 }}>UAN ID : {data?.uan_id}</Text>
                            </View>
                            <View>
                                <Text style={{ textAlign: "left", height: 18 }}>ESIC No : {data?.esic_no}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={[styles.container, styles.box]}>
                        <View style={styles.BodyPdf}>
                            <Text styles={styles.earnings}>Earnings</Text>
                            <View style={{ paddingTop: 20 }}>
                                <Text style={{ height: 30, paddingLeft: 10, textAlign: "left" }}>
                                    Basic / Stipend
                                </Text>
                                <Text style={{ height: 30, paddingLeft: 10, textAlign: "left" }}>
                                    HRA
                                </Text>
                                <Text style={{ height: 30, paddingLeft: 10, textAlign: "left" }}>
                                    Conveyance
                                </Text>
                                <Text style={{ height: 30, paddingLeft: 10, textAlign: "left" }}>
                                    Special Pay
                                </Text>
                                <Text style={{ height: 30, paddingLeft: 10, textAlign: "left" }}>
                                    Others
                                </Text>
                            </View>
                        </View>
                        <View style={styles.BodyPdf}>
                            <Text styles={styles.noOfUnit}>Total</Text>
                            <View style={{ paddingTop: 20 }}>
                                <Text style={{ height: 30, textAlign: "center" }}>
                                    {data?.basic_stipend}
                                </Text>
                                <Text style={{ height: 30, textAlign: "center" }}>
                                    {data?.hra}
                                </Text>
                                <Text style={{ height: 30, textAlign: "center" }}>
                                    {data?.conveyance}
                                </Text>
                                <Text style={{ height: 30, textAlign: "center" }}>
                                    {data?.special_pay}
                                </Text>
                                <Text style={{ height: 30, textAlign: "center" }}>
                                    {data?.others}
                                </Text>
                            </View>
                        </View>
                        <View style={styles.BodyPdf}>
                            <Text styles={styles.deductions}>Deductions</Text>
                            <View style={{ paddingTop: 20 }}>
                                <Text style={{ height: 30, paddingLeft: 10, textAlign: "left" }}>
                                    Employee PF
                                </Text>
                                <Text style={{ height: 30, paddingLeft: 10, textAlign: "left" }}>
                                    Professional Tax
                                </Text>
                                <Text style={{ height: 30, paddingLeft: 10, textAlign: "left" }}>
                                    ESIC
                                </Text>
                                <Text style={{ height: 30, paddingLeft: 10, textAlign: "left" }}>
                                    Others
                                </Text>
                            </View>
                        </View>

                        <View style={styles.BodyPdf}>
                            <Text styles={styles.amount}>Total</Text>
                            <View style={{ paddingTop: 20 }}>
                                <Text style={{ height: 30, textAlign: "center" }}>
                                    {data?.pf}
                                </Text>
                                <Text style={{ height: 30, textAlign: "center" }}>
                                    {data?.professional_tax}
                                </Text>
                                <Text style={{ height: 30, textAlign: "center" }}>
                                    {data?.esic}
                                </Text>
                                <Text style={{ height: 30, textAlign: "center" }}>
                                    {data?.others_deduction}
                                </Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.calculations}>
                        <Text >Total Earnings :  {data?.total_earning}</Text>
                        <Text >Total Deductions :   {data?.total_deduction}</Text>
                        <Text >Net Pay :   {data?.netpay}</Text>
                    </View>
                    <View style={styles.words}>
                        <Text>Amount in Words : {getNumber(data?.netpay)} Only</Text>
                    </View>

                    <View style={styles.footer}>
                        <Text>
                            This is a Computer geneated document, hence no signature is Required.
                        </Text>
                    </View>
                </Page>
            </Document>
        </>
    );
};

export default PdfTemplate;