import { useCallback } from "react";
import { useEffect, useState, useContext } from "react";
import { Button } from "primereact/button";

import { ToastContext } from "../../../providers/ToastProvider";
import ContactTable from "./ContactTable";
import AdditionalContactForm from "./AdditionalContactForm";
import CustomerService from "../service";

const customerService = new CustomerService();
export default function AdditionalCustomerContact({ customer }) {
  const [contacts, setContacts] = useState([]);
  const [contactOptions, setContactOptions] = useState({
    users: { choices: [] },
  });

  const [showDialog, setShowDialog] = useState(false);

  const toast = useContext(ToastContext);

  const getContacts = useCallback(() => {
    customerService
      .getCustomerContact(customer.id)
      .then((data) => setContacts(data))
      .catch((_) => toast.showWarning("Error fetching data"));
  }, [customer, toast]);

  useEffect(() => {
    getContacts();

    customerService
      .getCustomerContactOptions()
      .then((data) => setContactOptions(data))
      .catch((_) => toast.showWarning("Error fetching data"));
  }, [getContacts, toast]);

  const leftToolbarTemplate = (
    <Button
      label="New Contact"
      icon="pi pi-plus"
      className="p-button-success"
      onClick={() => setShowDialog(true)}
    />
  );

  const addCustomer = (data) => {
    let success = 1;
    data["customer"] = customer.id;

    customerService
      .addCustomerContact(data)
      .then(() => {
        toast.showSuccess("Added a contact");
        getContacts();
      })
      .catch((_) => {
        toast.showWarning("Error adding contact");
        success = 0;
      });

    getContacts();
    return success;
  };

  return (
    <>
      <AdditionalContactForm
        visible={showDialog}
        onHide={() => setShowDialog(false)}
        onSubmit={addCustomer}
        addContact
      />
      <ContactTable
        contacts={contacts}
        options={contactOptions}
        showAsCard
        leftToolbarTemplate={leftToolbarTemplate}
        getContacts={getContacts}
      />
    </>
  );
}
