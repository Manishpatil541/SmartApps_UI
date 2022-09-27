
import React from "react";
import { Box } from "@mui/system";
import LeaveService from "../lmtservices";
import { MenuItem, Select, Typography, Button } from "@mui/material";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import Select from '@mui/material/Select';
import { TextareaAutosize, TextField } from "@mui/material";


const removeTimezoneOffset = (date) => {
    var userTimezoneOffset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() + userTimezoneOffset);
};


const isNotValidDate = (
    leaveHistoryFromDate,
    leaveHistoryToDate,
    formValueFromDate,
    formValueToDate
) => {

    leaveHistoryFromDate = removeTimezoneOffset(leaveHistoryFromDate);
    leaveHistoryToDate = removeTimezoneOffset(leaveHistoryToDate);
    console.log({
        leaveHistoryFromDate,
        leaveHistoryToDate,
        formValueFromDate,
        formValueToDate,
    });
    return !(
        (formValueFromDate < leaveHistoryFromDate &&
            formValueToDate < leaveHistoryFromDate) ||
        (formValueFromDate > leaveHistoryToDate &&
            formValueToDate > leaveHistoryToDate)
    );
};


const FieldError = ({ errorText = "" }) => {
    if (errorText) {
        return <p style={{ color: "red" }}>{errorText}</p>;
    }
    return null;
};

const LEAVE_TYPE_OPTIONS = [
    { label: "EL", value: "el" },
    { label: "CL", value: "cl" },
    { label: "OL", value: "ol" },
];

const DEFAULT_FORM_VALUES = {
    fromDate: null,
    toDate: null,
    type: "",
    comment: "",
};

const DEFAULT_ERROR_VALUES = {
    fromDate: "",
    toDate: "",
    type: "",
    comment: "",
    formError: "",


};

const leaveService = new LeaveService();
const LeavesExp = () => {
    const [leaveHistory, setLeaveHistory] = React.useState([]);
    const [formValues, setFormValues] = React.useState(DEFAULT_FORM_VALUES);
    const [errorValues, setErrorValues] = React.useState(DEFAULT_ERROR_VALUES);
    React.useEffect(() => {
        leaveService
            .getLeaveDetails("api/leave_application/leave-history/")
            .then((data) => setLeaveHistory(data))
            .catch((err) => console.error(err));
    }, []);



    const handleFormValueChange = (e) => {


        setFormValues({


            ...formValues,


            [e.target.name]: e.target.value,


        });


    };



    const validateForm = () => {


        // return true if valid else false



        let isValid = true;


        let errors = {};



        console.log(leaveHistory, formValues, errorValues, errors, "aad");


        if (!formValues.fromDate) {


            errors.fromDate = "From Date is required";


            isValid = false;


        }



        if (!formValues.toDate) {


            errors.toDate = "To Date is required";


            isValid = false;


        }


        if (!formValues.comment) {


            errors.comment = "comment is required";


            isValid = false;


        }



        if (


            formValues.fromDate &&


            formValues.toDate &&


            formValues.fromDate <= formValues.toDate


        ) {


            const isNewDateNotValid = leaveHistory.some((leaveData) =>


                isNotValidDate(


                    new Date(leaveData.from_date),


                    new Date(leaveData.to_date),


                    formValues.fromDate,


                    formValues.toDate


                )


            );



            if (isNewDateNotValid) {


                console.log(isNewDateNotValid);


                isValid = false;


                errors.formError = "Already applied leave on these dates";


            }


        }



        setErrorValues(errors);



        return isValid;


    };



    const handleSubmit = () => {


        if (validateForm()) {


            // if valid then post the data=


            console.log("posting the data", formValues);


        } else {


            console.log("form has error");


        }


    };



    return (


        <Box sx={{ ml: 8, mt: 8 }}>


            <Typography>*Select Type</Typography>


            <Select


                sx={{ fullWidth: true }}


                variant="outlined"


                size="small"


                name="type"


                label="Select Type"


                value={formValues.type}


                onChange={handleFormValueChange}


            >


                {LEAVE_TYPE_OPTIONS.map((option) => (


                    <MenuItem key={option.value} value={option.value}>


                        {option.label}


                    </MenuItem>


                ))}


            </Select>


            <FieldError errorText={errorValues.type} />



            <Typography>*From Date</Typography>


            <LocalizationProvider dateAdapter={AdapterDateFns}>


                <DesktopDatePicker


                    sx={{ fullWidth: true }}


                    variant="outlined"


                    size="small"


                    label="From Date"


                    value={formValues.fromDate}


                    onChange={(value) =>


                        handleFormValueChange({


                            target: { name: "fromDate", value: value },


                        })


                    }


                    renderInput={(params) => <TextField size="small" {...params} />}


                />


                <FieldError errorText={errorValues.fromDate} />


            </LocalizationProvider>



            <Typography>*To Date</Typography>


            <LocalizationProvider dateAdapter={AdapterDateFns}>


                <DesktopDatePicker


                    sx={{ fullWidth: true }}


                    variant="outlined"


                    size="small"


                    label="To Date"


                    value={formValues.toDate}


                    onChange={(value) =>


                        handleFormValueChange({ target: { name: "toDate", value: value } })


                    }


                    renderInput={(params) => <TextField size="small" {...params} />}


                />


                <FieldError errorText={errorValues.toDate} />


            </LocalizationProvider>



            <Typography>*Comment</Typography>


            <TextareaAutosize


                label="Comment"


                aria-label="minimum height"


                minRows={3}


                name="comment"


                style={{ width: "96%" }}


                variant="outlined"


                onChange={handleFormValueChange}


                value={formValues.comment}


            />


            <FieldError key="comment" errorText={errorValues.comment} />



            <FieldError key="formError" errorText={errorValues.formError} />


            <Button onClick={handleSubmit}>Submit</Button>


        </Box>


    );


};

export default LeavesExp;










