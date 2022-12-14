// import { render } from "node-sass";
// import React, { useState, useEffect } from "react";
// import ReactFileReader from 'react-file-reader';


// export default PayslipUpload = () => {
//     const [upload, setUpload] = useState('')

//     const handleFiles = files => {
//         var reader = new FileReader();
//         reader.onload = function(e) {
//             // Use reader.result
//             alert(reader.result)
//         }
//         reader.readAsText(files[0]);
//     }

//     return (
//         <>
//             <ReactFileReader handleFiles={handleFiles}>
//                 <button className='btn'>Upload</button>
//             </ReactFileReader>
//         </>
//     )
// }

import React, { Component } from "react";
import axios from "axios";
import { Button, FormGroup, Form } from "react-bootstrap";

class PayslipUpload extends Component {
    handleFile = (event) => {
        event.preventDefault();

        const fileToUpload = event.target.files[0];
        this.setState({
            fileToUpload: fileToUpload,
        });
    };

    handleSubmitData = (event) => {
        event.preventDefault();

        let formData = new FormData();
        formData.append("file", this.state.fileToUpload);

        axios
            .post("http://localhost:8000/payslip/upload/", formData)
            .then((response) => {
                console.log(response);
            })
            .catch((error) => {
                console.log(error.response);
            });
    };

    render() {
        return (
            <main className="content">
                <h1 className="text-white text-uppercase text-center my-4">
                    Price comparison
                </h1>
                <form onSubmit={this.handleSubmitData}>
                    <FormGroup>
                        <Form.Label>Upload file</Form.Label>
                        <Form.Control type="file" onChange={this.handleFile}></Form.Control>
                    </FormGroup>
                    <Button block bssize="large" type="submit">
                        Submit
                    </Button>
                </form>
            </main>
        );
    }
}
export default PayslipUpload;