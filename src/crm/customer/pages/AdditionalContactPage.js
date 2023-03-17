import { useCallback } from "react";
import { useEffect, useState, useContext } from "react";
import { Button } from "primereact/button";

import { ToastContext } from "../../../providers/ToastProvider";
import { ContactTable, AdditionalContactForm } from "../contact";
import CustomerService from "../service";

const customerService = new CustomerService();
export function AdditionalContactPage() {
  const [contacts, setContacts] = useState([]);
  const [showDialog, setShowDialog] = useState(false);
  const [contactOptions, setContactOptions] = useState({
    users: { choices: [] },
  });

  const toast = useContext(ToastContext);

  const getContacts = useCallback(() => {
    customerService
      .getCustomerContact()
      .then((data) => setContacts(data))
      .catch((_) => toast.showWarning("Error fetching data"));
  }, [toast]);

  useEffect(() => {
    getContacts();

    customerService
      .getCustomerContactOptions()
      .then((data) => setContactOptions(data))
      .catch((_) => toast.showWarning("Error fetching data"));
  }, [getContacts, toast]);

  const leftToolbarTemplate = () => {
    return (
      <>
        <Button
          label="New Contact"
          icon="pi pi-plus"
          className="p-button-success mr-2"
          onClick={() => setShowDialog(true)}
        />
      </>
    );
  };

  const addCustomerContact = (data) => {
    let success = 1;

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

    return success;
  };

  return (
    
    <>
        <div style={{position:"relative",top:"100px"}}> 
      <AdditionalContactForm
        visible={showDialog}
        onHide={() => setShowDialog(false)}
        onSubmit={addCustomerContact}
        showCustomer
        addContact
      />
      <ContactTable
        contacts={contacts}
        options={contactOptions}
        leftToolbarTemplate={leftToolbarTemplate}
        className="m-12"
        getContacts={getContacts}
      />
      </div>
    </>
  );
}
