import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

// Create styles
const styles = StyleSheet.create({
  footer: {
    margin: 10,
    padding: 10,
    textAlign: "center",
    flexGrow: 1,
    fontSize: 8,
},
});

// Create Document Component
const Footer = () => (
      <View style={styles.footer}>
        <Text>
          This is a Computer geneated document, hence no signature is Required.
        </Text>
      </View>
);
export default Footer;