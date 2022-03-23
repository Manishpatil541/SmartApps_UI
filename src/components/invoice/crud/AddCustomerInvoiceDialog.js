import { useState, useRef, useContext, useEffect } from "react";
import CustomerInvoiceService from "../service";
import { useFormData } from "../../../common/field";
import { ToastContext } from "../../../providers/ToastProvider";
import { useNavigate } from "react-router-dom";
import { Dialog } from "primereact/dialog";
import { Skeleton } from "primereact/skeleton";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Checkbox } from "primereact/checkbox";
import { RadioButton } from 'primereact/radiobutton';


const customerInvoiceService = new CustomerInvoiceService();

export default function AddCustomerInvoiceDialog({ isVisible, hideDialog }) {

    let netAmount = 0
    let totalNoOfUnitsConsumed = 0

    const [options, setOptions] = useState({
        customer_name: { choices: [] },
        region: { choices: [] },
        invoice_type: { choices: [] },
        po_number: { choices: [] },
        designer: { choices: [] },
        industry: { choices: [] },
        created_by: { choices: [] },
    });

    const [customerInvoiceDetails, setCustomerInvoiceDetails, handleOnChange] = useFormData({
        cgst: 9,
        sgst: 9,
        igst: 18,
        igst_sez: 0,
        vat: 19,
        hst: 13,
        no_tax: "No tax",
        total_no_of_units_consumed: 0
    });
    const [designerFormValues, setDesignerFormValues] = useState([{ designer_name: "", no_of_units: 0, rate: 0, amount: 0 }])

    const [submitted, setSubmitted] = useState(false);
    const dialogDivAppendRef = useRef(null);
    const [customerName, setCustomerName] = useState({
        no_of_units: 0
    });

    const [radio, setRadio] = useState(false);
    const [outOfState, setOutOfState] = useState(false);
    const [sez, setSez] = useState(false);

    const toast = useContext(ToastContext);
    let history = useNavigate();

    const handleRadioChange = (e) => {
        handleOnChange(e)
        setRadio(e.value)
        setOutOfState(false)
        setSez(false)
    }

    const handleOutOfState = (e) => {
        handleOnChange(e)
        setOutOfState(e.value)
        setRadio(false)
        setSez(false)
    }

    const handleSez = (e) => {
        handleOnChange(e)
        setSez(e.value)
        setRadio(false)
        setOutOfState(false)
    }

    const getOptions = () => {
        customerInvoiceService
            .getCustomerInvoiceOptions()
            .then((data) => {
                setOptions(data.options);
            })
            .catch((_) => toast.showWarning("There was an error fetching data"));
    };

    const handlePoNoChange = (e) => {
        customerInvoiceService
            .getCustomer(e.target.value)
            .then((data) => {
                setCustomerName(data)
                setCustomerInvoiceDetails({
                    ...customerInvoiceDetails,
                    po_number: data.id,
                    quotation_number: data.quotation_no,
                    currency: data.currency,
                    total_no_of_units: data.no_of_units,
                    payment_terms: data.payment_terms,
                })
            })
            .catch((err) => console.log(err))
    }

    const handleCustomerChange = (e) => {
        handleOnChange(e)
        customerInvoiceService
            .getCustomerPo(e.target.value)
            .then((data) => {
                setOptions({
                    ...options,
                    po_number: {
                        choices: data
                    }
                })
            })
    }

    useEffect(() => {
        getOptions();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const addCustomerInvoice = (e) => {
        const data = {
            ...customerInvoiceDetails,
            designer: designerFormValues,
        }

        e.preventDefault();
        if (customerInvoiceDetails.total_no_of_units_consumed > customerInvoiceDetails?.total_no_of_units) {
            toast.showError("Error-total no of units consumed should be lesser than total no of units")
        }
        else {
            customerInvoiceService
                .addCustomerInvoice(data)
                .then((invoice) => history.push("/invoice/" + invoice.id))
                .catch((_) => toast.showWarning("There was an error adding customer Invoice"));
        }
    };

    const customerInvoiceDialogFooter = (
        <>
            <Button
                label="Close"
                icon="pi pi-times"
                className="p-button-text"
                onClick={hideDialog}
            />
            <Button
                label="Add"
                icon="pi pi-check"
                className="p-button-text"
                type="submit"
                onClick={addCustomerInvoice}
            />
        </>
    );

    let handleChange = (i, e) => {
        let newFormValues = [...designerFormValues];
        newFormValues[i][e.target.name] = e.target.value;

        let no_of_units = newFormValues[i]["no_of_units"] ? parseInt(newFormValues[i]["no_of_units"]) : 0
        newFormValues[i]["no_of_units"] = no_of_units

        let rate = newFormValues[i]["rate"] ? parseInt(newFormValues[i]["rate"]) : 0

        newFormValues[i]["amount"] = no_of_units * rate;
        setDesignerFormValues(newFormValues);

        newFormValues.forEach(amt => {
            netAmount += amt.amount
            totalNoOfUnitsConsumed += amt.no_of_units
        })
        let noOfUnitsLeft = (customerName?.no_of_units - customerInvoiceDetails.total_no_of_units_consumed)

        setCustomerInvoiceDetails({
            ...customerInvoiceDetails,
            net_amount: netAmount,
            total_no_of_units_consumed: totalNoOfUnitsConsumed,
            total_no_of_units_left: noOfUnitsLeft
        })

    }

    useEffect(() => {

        if (customerInvoiceDetails.region === "India" && radio === true) {

            let withinStateTax = parseInt(customerInvoiceDetails.net_amount) +
                (parseInt(customerInvoiceDetails.net_amount) * ((customerInvoiceDetails.cgst + customerInvoiceDetails.sgst) / 100))

            setCustomerInvoiceDetails({
                ...customerInvoiceDetails,
                total_amount: withinStateTax
            })
        }
        else if (customerInvoiceDetails.region === "India" && outOfState === true) {
            let outOfStateTax = parseInt(customerInvoiceDetails.net_amount) + (parseInt(customerInvoiceDetails.net_amount) * (customerInvoiceDetails.igst / 100))

            setCustomerInvoiceDetails({
                ...customerInvoiceDetails,
                total_amount: outOfStateTax
            })
        }
        else if (customerInvoiceDetails.region === "India" && customerInvoiceDetails.invoice_type === "Export") {
            let indiaExport = parseInt(customerInvoiceDetails.net_amount)

            setCustomerInvoiceDetails({
                ...customerInvoiceDetails,
                total_amount: indiaExport
            })
        }
        else if (customerInvoiceDetails.region === "Germany" && customerInvoiceDetails.invoice_type === "Domestic") {
            let germanyDomestricTax = parseInt(customerInvoiceDetails.net_amount) +
                (parseInt(customerInvoiceDetails.net_amount) * ((customerInvoiceDetails.vat) / 100))
            const germanyNotes = "Steuerschuldnerschaft des Leistungsempfangers"

            setCustomerInvoiceDetails({
                ...customerInvoiceDetails,
                total_amount: germanyDomestricTax,
                notes: germanyNotes
            })
        }
        else if (customerInvoiceDetails.region === "Germany" && customerInvoiceDetails.invoice_type === "Export") {
            let germanyExportTax = parseInt(customerInvoiceDetails.net_amount)
            const germanyNotes = "Steuerschuldnerschaft des Leistungsempfangers"

            setCustomerInvoiceDetails({
                ...customerInvoiceDetails,
                total_amount: germanyExportTax,
                notes: germanyNotes
            })
        }
        else if (customerInvoiceDetails.region === "Canada" && customerInvoiceDetails.invoice_type === "Domestic") {
            let canadaDomesticTax = parseInt(customerInvoiceDetails.net_amount) +
                (parseInt(customerInvoiceDetails.net_amount) * ((customerInvoiceDetails.hst) / 100))

            setCustomerInvoiceDetails({
                ...customerInvoiceDetails,
                total_amount: canadaDomesticTax
            })
        }
        else if (customerInvoiceDetails.region === "Canada" && customerInvoiceDetails.invoice_type === "Export") {
            let canadaExportTax = parseInt(customerInvoiceDetails.net_amount)

            setCustomerInvoiceDetails({
                ...customerInvoiceDetails,
                total_amount: canadaExportTax
            })
        }
        else {
            let usaTax = parseInt(customerInvoiceDetails.net_amount)

            setCustomerInvoiceDetails({
                ...customerInvoiceDetails,
                total_amount: usaTax
            })
        }
    }, [customerInvoiceDetails.region, customerInvoiceDetails.invoice_type, customerInvoiceDetails.net_amount, radio, outOfState, sez])

    let addFormFields = () => {
        setDesignerFormValues([...designerFormValues, { designer_name: "", no_of_units: "", rate: "", amount: "" }])
    }

    let removeFormFields = (i) => {
        let newFormValues = [...designerFormValues];
        newFormValues.splice(i, 1);
        setDesignerFormValues(newFormValues)
    }

    const addCustomerInvoiceForm = (
        <>
            <h5> Invoice Details</h5>
            <div className="p-fluid formgrid grid">
                <div className="field col-12">
                    <label htmlFor="customer_name">Customer Name *</label>
                    <Dropdown
                        id="customer_name"
                        name="customer_name"
                        value={customerInvoiceDetails.customer_name}
                        onChange={(e) => handleCustomerChange(e)}
                        options={options?.customer_name?.choices}
                        optionLabel="display_name"
                        optionValue="value"
                        filter
                        showClear
                        filterBy="display_name"
                        placeholder="Select a Customer"
                        className={
                            !customerInvoiceDetails.customer_name && submitted ? "p-invalid" : ""
                        }
                        required
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="po_number">PO Number *</label>
                    <Dropdown
                        id="po_number"
                        name="po_number"
                        value={customerInvoiceDetails.po_number}
                        onChange={(e) => handlePoNoChange(e)}
                        options={options?.po_number?.choices}
                        optionLabel="po_no"
                        optionValue="id"
                        filter
                        showClear
                        filterBy="display_name"
                        placeholder="Select a Po Number"
                        className={
                            !customerInvoiceDetails.po_number && submitted ? "p-invalid" : ""
                        }
                        required
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="quotation_number">Quotation Number *</label>
                    <InputText
                        id="quotation_number"
                        name="quotation_number"
                        value={customerName ? customerName.quotation_no : ""}
                        onChange={handleOnChange}
                        type="text"
                        disabled={true}
                        required
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="region">Region *</label>
                    <Dropdown
                        id="region"
                        name="region"
                        value={customerInvoiceDetails.region}
                        onChange={handleOnChange}
                        options={options?.region?.choices}
                        optionLabel="display_name"
                        optionValue="value"
                        placeholder="Select a Region"
                        className={
                            !customerInvoiceDetails.region && submitted ? "p-invalid" : ""
                        }
                        required
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="currency">Currency *</label>
                    <InputText
                        id="currency"
                        name="currency"
                        value={customerName ? customerName.currency : ""}
                        onChange={handleOnChange}
                        disabled={true}
                        required
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="industry">Industry *</label>
                    <Dropdown
                        id="industry"
                        name="industry"
                        value={customerInvoiceDetails.industry}
                        onChange={handleOnChange}
                        options={options?.industry?.choices}
                        optionLabel="display_name"
                        optionValue="value"
                        className={
                            !customerInvoiceDetails.industry && submitted ? "p-invalid" : ""
                        }
                        required
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="invoice_type">Invoice Type *</label>
                    <Dropdown
                        id="invoice_type"
                        name="invoice_type"
                        value={customerInvoiceDetails.invoice_type}
                        onChange={handleOnChange}
                        options={options?.invoice_type?.choices}
                        optionLabel="display_name"
                        optionValue="value"
                        className={
                            !customerInvoiceDetails.invoice_type && submitted ? "p-invalid" : ""
                        }
                        required
                    />
                </div>
                {customerInvoiceDetails.invoice_type === "Domestic" && customerInvoiceDetails.region === "India" ?
                    <>
                        <div className="field-checkbox col-12 md:col-3">
                            <RadioButton
                                name="within_state"
                                inputId="within_state"
                                value={true}
                                onChange={(e) => handleRadioChange(e)}
                                checked={radio === true}
                            />
                            <label htmlFor="within_state">Within State</label>
                        </div>
                        <div className="field-checkbox col-12 md:col-3">
                            <RadioButton
                                name="out_of_state"
                                inputId="out_of_state"
                                value={true}
                                onChange={(e) => handleOutOfState(e)}
                                checked={outOfState === true}
                            />
                            <label htmlFor="out_of_state">Out of State</label>
                        </div>
                        <div className="field-checkbox col-12 md:col-3">
                            <Checkbox
                                name="is_this_a_sez_customer"
                                inputId="is_this_a_sez_customer"
                                value={true}
                                onChange={(e) => handleSez(e)}
                                checked={sez === true}
                            />
                            <label htmlFor="is_this_a_sez_customer">Is this a SEZ Customer</label>
                        </div>
                    </> : ""}
                <div className="field col-12">
                </div>
                <h6>Tax Type</h6>
                <div className=" field col-12  row " style={{ marginBottom: 0 }}>
                    {radio === true && customerInvoiceDetails.invoice_type === "Domestic" && customerInvoiceDetails.region === "India" ?
                        <>
                            <div className="field col-12 md:col-3">
                                <label htmlFor="cgst"> CGST *</label>
                                <div className="p-inputgroup">
                                    <InputText
                                        id="cgst"
                                        name="cgst"
                                        value={customerInvoiceDetails.cgst}
                                        onChange={handleOnChange}
                                        type="text"
                                        disabled={true}
                                        required
                                    />
                                    <span className="p-inputgroup-addon">%</span>
                                </div>
                            </div>
                            <div className="field col-12 md:col-3">
                                <label htmlFor="sgst"> SGST *</label>
                                <div className="p-inputgroup">
                                    <InputText
                                        id="sgst"
                                        name="sgst"
                                        value={customerInvoiceDetails.sgst}
                                        onChange={handleOnChange}
                                        type="text"
                                        disabled={true}
                                        required
                                    />
                                    <span className="p-inputgroup-addon">%</span>
                                </div>
                            </div>
                        </> : " "}
                    {outOfState === true && customerInvoiceDetails.invoice_type === "Domestic" && customerInvoiceDetails.region === "India" ?
                        <div className="field col-12 md:col-3">
                            <label htmlFor="igst"> IGST *</label>
                            <div className="p-inputgroup">
                                <InputText
                                    id="igst"
                                    name="igst"
                                    value={customerInvoiceDetails.igst}
                                    onChange={handleOnChange}
                                    type="text"
                                    disabled={true}
                                    required
                                />
                                <span className="p-inputgroup-addon">%</span>
                            </div>
                        </div> : " "}
                    {customerInvoiceDetails.invoice_type === "Domestic" && customerInvoiceDetails.region === "India" && sez === true ?
                        <div className="field col-12 md:col-3">
                            <label htmlFor="igst_sez"> IGST (sez-customer) *</label>
                            <div className="p-inputgroup">
                                <InputText
                                    id="igst_sez"
                                    name="igst_sez"
                                    value={customerInvoiceDetails.igst_sez}
                                    onChange={handleOnChange}
                                    type="text"
                                    disabled={true}
                                    required
                                />
                                <span className="p-inputgroup-addon">%</span>
                            </div>
                        </div> : " "}
                    {customerInvoiceDetails.invoice_type === "Export" ||
                        (customerInvoiceDetails.invoice_type === "Domestic" && customerInvoiceDetails.region === "USA") ?
                        <div className="field col-12 md:col-3">
                            <InputText
                                id="no_tax"
                                name="no_tax"
                                value={customerInvoiceDetails.no_tax}
                                onChange={handleOnChange}
                                type="text"
                                disabled={true}
                                required
                            />
                        </div> : ""}
                </div>
                {customerInvoiceDetails.region === "Germany" && customerInvoiceDetails.invoice_type === "Domestic" ?
                    <div className="field col-12 md:col-3">
                        <label htmlFor="no_tax">VAT</label>
                        <div className="p-inputgroup">
                            <InputText
                                id="vat"
                                name="vat"
                                value={customerInvoiceDetails.vat}
                                onChange={handleOnChange}
                                type="text"
                                disabled={true}
                                required
                            />
                            <span className="p-inputgroup-addon">%</span>
                        </div>
                    </div> : " "}
                {customerInvoiceDetails.invoice_type === "Domestic" && customerInvoiceDetails.region === "Canada" ?
                    <div className="field col-12 md:col-3">
                        <label htmlFor="no_tax">HST</label>
                        <div className="p-inputgroup">
                            <InputText
                                id="hst"
                                name="hst"
                                value={customerInvoiceDetails.hst}
                                onChange={handleOnChange}
                                type="text"
                                disabled={true}
                                required
                            />
                            <span className="p-inputgroup-addon">%</span>
                        </div>
                    </div> : " "}
                <div className="field col-12">
                    <label htmlFor="invoice_date">Invoice Date *</label>
                    <InputText
                        id="invoice_date"
                        name="invoice_date"
                        value={customerInvoiceDetails.invoice_date}
                        onChange={handleOnChange}
                        type="date"
                        // min={new Date().toISOString().split("T")[0]}
                        required
                    />
                </div>
                <div className="col">
                    <h5>Designer</h5>
                    {designerFormValues.map((element, index) => (
                        <div key={index} className="p-fluid grid">
                            <div className="row" 
                            style={{ marginBottom: "0.25rem", marginTop: "1.5rem" }}>
                                <div className=" col">
                                    <span className="p-float-label">
                                        <InputText
                                            id="designer_name"
                                            name="designer_name"
                                            value={element.designer_name || ""}
                                            onChange={e => handleChange(index, e)}
                                            type="text"
                                            required
                                        />
                                        <label htmlFor="designer_name">Designer Name *</label>
                                    </span>
                                </div>
                                <div className="col">
                                    <span className="p-float-label">
                                        <InputText
                                            type="number"
                                            name="no_of_units"
                                            placeholder="No of Units"
                                            value={element.no_of_units || 0}
                                            onChange={e => handleChange(index, e)}
                                        />
                                        <label htmlFor="no_of_units">No of Units *</label>
                                    </span>
                                </div>
                                <div className="col">
                                    <span className="p-float-label">
                                        <InputText
                                            type="number"
                                            name="rate"
                                            placeholder="Rate"
                                            value={element.rate || 0}
                                            onChange={e => handleChange(index, e)}
                                        />
                                        <label htmlFor="rate">Rate *</label>
                                    </span>
                                </div>
                                <div className="col">
                                    <span className="p-float-label">
                                        <InputText
                                            type="number"
                                            name="amount"
                                            placeholder="Amount"
                                            value={element.no_of_units * element.rate || 0}
                                            disabled={true}
                                        />
                                        <label htmlFor="amount">Amount *</label>
                                    </span>
                                </div>
                                <div>{
                                    index === 0 ?
                                        <Button
                                            icon="pi pi-plus"
                                            className="p-button-rounded"
                                            type="button"
                                            onClick={() => addFormFields()}
                                        /> :
                                        <Button
                                            type="button"
                                            icon="pi pi-trash"
                                            className="p-button-rounded p-button-danger"
                                            onClick={() => removeFormFields(index)}
                                        />
                                }
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="field col-12">
                    <label htmlFor="net_amount">Net Amount *</label>
                    <InputText
                        id="net_amount"
                        name="net_amount"
                        value={customerInvoiceDetails.net_amount || 0}
                        onChange={handleOnChange}
                        type="text"
                        disabled={true}
                        required
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="total_amount">Total Amount *</label>
                    <InputText
                        id="total_amount"
                        name="total_amount"
                        value={customerInvoiceDetails.total_amount || 0}
                        onChange={handleOnChange}
                        type="text"
                        disabled={true}
                        required
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="total_no_of_units">Total no of units *</label>
                    <InputText
                        id="total_no_of_units"
                        name="total_no_of_units"
                        value={customerName ? customerName.no_of_units : 0}
                        onChange={handleOnChange}
                        type="text"
                        disabled={true}
                        required
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="total_no_of_units_consumed">Total no of units consumed *</label>
                    <InputText
                        id="total_no_of_units_consumed"
                        name="total_no_of_units_consumed"
                        value={customerInvoiceDetails.total_no_of_units_consumed <= customerName?.no_of_units ?
                            customerInvoiceDetails.total_no_of_units_consumed :
                            "Error-total no of units consumed should be lesser than total no of units"}
                        onChange={handleOnChange}
                        type="text"
                        disabled={true}
                        required
                        className={customerInvoiceDetails.total_no_of_units_consumed <= customerName?.no_of_units ?
                            "" : "p-invalid"}
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="total_no_of_units_left">Total no of units left *</label>
                    <InputText
                        id="total_no_of_units_left"
                        name="total_no_of_units_left"
                        value={customerInvoiceDetails.total_no_of_units_left || 0}
                        onChange={handleOnChange}
                        type="text"
                        disabled={true}
                        required
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="hsn_sac_no">HSN SAC No *</label>
                    <InputText
                        id="hsn_sac_no"
                        name="hsn_sac_no"
                        value={customerInvoiceDetails.hsn_sac_no}
                        onChange={handleOnChange}
                        type="text"
                        required
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="invoice_number">Payment Terms *</label>
                    <InputText
                        id="payment_terms"
                        name="payment_terms"
                        value={customerInvoiceDetails.payment_terms}
                        onChange={handleOnChange}
                        type="text"
                        required
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="created_by">BDE Name *</label>
                    <Dropdown
                        id="created_by"
                        name="created_by"
                        value={customerInvoiceDetails.created_by}
                        onChange={handleOnChange}
                        options={options?.created_by?.choices}
                        optionLabel="display_name"
                        optionValue="value"
                        className={
                            !customerInvoiceDetails.created_by && submitted ? "p-invalid" : ""
                        }
                        required
                    />
                </div>
                <div className="field col-12">
                    <label htmlFor="notes">Notes</label>
                    <InputText
                        id="notes"
                        name="notes"
                        value={customerInvoiceDetails.notes}
                        onChange={handleOnChange}
                        type="text"
                        required
                    />
                </div>
                <div className="field-checkbox col-12 md:col-6">
                    <Checkbox
                        name="scanned_signature"
                        inputId="scanned_signature"
                        value={true}
                        onChange={handleOnChange}
                        checked={customerInvoiceDetails.scanned_signature}
                    />
                    <label htmlFor="scanned_signature">Scanned Signature</label>
                </div>
                <div className="field-checkbox col-12 md:col-6">
                    <Checkbox
                        name="lower_tds"
                        inputId="lower_tds"
                        value={true}
                        onChange={handleOnChange}
                        checked={customerInvoiceDetails.lower_tds}
                    />
                    <label htmlFor="lower_tds">Lower TDS</label>
                </div>
            </div>
        </>
    )

    const skeleton = (
        <>
            <Skeleton />
            <br></br>
            <Skeleton />
            <br></br>
            <Skeleton width="50%" />
        </>
    );

    return (
        <div>
            <form onSubmit={addCustomerInvoice} onInvalid={() => setSubmitted(true)}>
                {/* append the dialog to this div */}
                <div ref={dialogDivAppendRef}></div>

                {/* Dialog should be appended to a div inside form */}
                <Dialog
                    visible={isVisible}
                    appendTo={dialogDivAppendRef.current}
                    style={{ width: "90%" }}
                    footer={customerInvoiceDialogFooter}
                    header="Invoice Details"
                    modal
                    className="p-fluid"
                    onHide={hideDialog}
                >
                    {options ? addCustomerInvoiceForm : skeleton}
                </Dialog>
            </form>
        </div>
    )
}