import { useEffect, useState, useContext, useRef } from "react";
import { useNavigate, useMatch } from "react-router-dom";
import { Dialog } from "primereact/dialog";
import { FileUpload } from "primereact/fileupload";
import { Button } from "primereact/button";

import CustomerService from "../service";
import { ToastContext } from "../../../providers/ToastProvider";

const customerService = new CustomerService();
export default function CustomerImportButton() {
  let history = useNavigate();
  let match = useMatch();

  const fileRef = useRef(null);
  const toast = useContext(ToastContext);

  const [displayDialog, setDisplayDialog] = useState(false);
  const [valueData, setValueData] = useState([]);

  const uploadHandler = (e) => {
    let file = fileRef.current.files[0];

    if (file) {
      customerService
        .uploadCustomerData(file)
        .then((data) => {
          setValueData(data);
          setDisplayDialog(false);
        })
        .catch((err) => toast.showError(err.response.data))
        .finally(() => {
          try {
            fileRef.current.clear();
          } catch (err) {}
        });
    }
  };

  useEffect(() => {
    if (valueData.length !== 0) {
      history.push({
        pathname: `${match.path}/import`,
        state: { data: valueData },
      });
    }
  }, [valueData, history, match]);

  const footer = (
    <>
      <Button
        label="Download Template"
        icon="pi pi-download"
        className="mr-2 inline-block"
        onClick={() => customerService.getCustomerImportTemplate()}
      />
      <FileUpload
        ref={fileRef}
        name="import"
        mode="basic"
        accept=".xlsx, application/xlsx"
        customUpload
        uploadHandler={uploadHandler}
        maxFileSize={10000000}
        label="Upload"
        chooseLabel="Upload"
        className="mr-2 inline-block"
        auto
      />
    </>
  );
  return (
    <>
      <Button
        label="Import"
        icon="pi pi-plus"
        onClick={() => setDisplayDialog(true)}
        className="mr-2 inline-block"
      />
      <Dialog
        header="Import Customer Data"
        footer={footer}
        style={{ width: "50vw" }}
        visible={displayDialog}
        onHide={() => setDisplayDialog(false)}
      >
        <p>
          Upload excel or csv file according to the template ,<br></br>
          (* fields are required)
        </p>
      </Dialog>
    </>
  );
}
