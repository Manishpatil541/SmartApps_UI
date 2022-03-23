import { Modal, Button } from "react-bootstrap";

function SuccessAlert({ title, body, onClose }) {
  return (
    <Modal
      size="sm"
      show={true}
      onHide={onClose}
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{body ? body : null}</Modal.Body>
      <Modal.Footer className="d-flex justify-content-center">
        <Button variant="success" onClick={onClose}>
          Ok
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default SuccessAlert;
