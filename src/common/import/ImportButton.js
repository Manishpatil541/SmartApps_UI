import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { FileUpload } from "primereact/fileupload";
import { useState } from "react";

export default function ImportButton({
  title = "Import Data",
  downloadTemplate,
  uploadFile,
}) {
  const [displayDialog, setDisplayDialog] = useState(false);

  const uploadHandler = (e) => {
    let file = e.files[0];

    if (file) {
      uploadFile(file);
    }

    setDisplayDialog(false);
  };

  const footer = (
    <>
      <Button
        label="Download Template"
        icon="pi pi-download"
        className="mr-2 inline-block"
        onClick={downloadTemplate}
      />

      <FileUpload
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
        header={title}
        footer={footer}
        style={{ width: "50vw" }}
        visible={displayDialog}
        onHide={() => setDisplayDialog(false)}
      >
        <p>
          Upload excel or csv file according to the template ,<br></br>
          (* fields are required) (url should be prefixed with 'https://' eg:-
          https://google.com)
        </p>
      </Dialog>
    </>
  );
}
