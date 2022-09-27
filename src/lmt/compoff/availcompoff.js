import   React ,{useState,useEffect}from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import MenuItem from "@mui/material/MenuItem";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import LeaveService from "../lmtservices";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Chip from "@mui/material/Chip";
import Availedcompoffhistory from './availedcompoffhistory'
import { ToastContext } from "../../providers/ToastProvider";
import { useContext } from "react";
import moment from "moment";
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));

const BootstrapDialogTitle = (props) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

BootstrapDialogTitle.propTypes = {
  children: PropTypes.node,
  onClose: PropTypes.func.isRequired,
};

const leaveService = new LeaveService();
export default function Availcompoff() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(0);
  const [selectType, setSelectType] = useState(null);
  const [Fromdate, setFromdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  const [comment, setComment] = useState(null);
  const [Compoffdetails, setCompoffDetails] = useState([]);
  const toast = useContext(ToastContext);
  const initialValues = { from_date: "", to_date: "", comments: "", type: "" };
  const [formValues, setFormValues] = useState(initialValues);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmit, setIsSubmit] = useState(false);
  const newDate = moment(Fromdate).format("YYYY-MM-DD");

  const newDate1 = moment(Todate).format("YYYY-MM-DD");
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClickClose = () => {
    setOpen(false);
  };

  const handleChange1 = (newValue) => {
    setFromdate(newValue);
  };

  const handleChange2 = (newValue) => {
    setTodate(newValue);
  };

  const [options, setOptions] = useState({
    leave_type: { choices: [] },
  });

  function convertDate(endDate) {
    let date = new Date(endDate),
      month = ("0" + (date.getMonth() + 1)).slice(-2),
      day = ("0" + date.getDate()).slice(-2);
    return [date.getFullYear(), month, day].join("-");
  }
  useEffect(() => {
    leaveService
      .getCompoffavailabelDetails("api/comp_off/compoff_availability/")
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, []);


  const onSubmitHandle = () => {
    convertDate();

    {
      Compoffdetails.map((Compoffdetail) => {

        if (Compoffdetail.available_compoff >= 1) {


          const data = {
            leave_type: selectType,
            to_date: Todate ? convertDate(Todate) : "",
            from_date: Fromdate ? convertDate(Fromdate) : "",
            comment: comment,
          };
          console.log(data);

          leaveService
            .postAvail(data)
            .then((_) => {
              setOpen("");
              setSelectType("");
              setComment("");
              setTodate("");
              setFromdate("");
              convertDate();
              toast.showSuccess("CompOff Applied   Succssfully !!!!");
            })


            .catch((err) => {
              console.error(err);

            });

        }

        else {
          toast.showError("Sorry , you don't have any compoff to apply  !!!!");
        };
      })
    };

  }

  const getOptions = () => {
    leaveService
      .getCompoffOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  useEffect(() => {
    getOptions();
  }, []);

  const handleSubmit = (e) => {

    e.preventDefault();
    setFormErrors(validate(formValues));
    setIsSubmit(true);

  };

  useEffect(() => {
    console.log(formErrors);
    if (Object.keys(formErrors).length === 0 && isSubmit) {
      console.log(formValues);
    }
  }, [formErrors]);

  const validate = (values) => {
    const errors = {};
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!values.comments) {
      errors.comments = "Comment       is required!";
    }
    if (!values.from_date) {
      errors.from_date = "From_Date is required!";
    }
    if (!values.to_date) {
      errors.to_date = "To_Date is required!";
    }
    if (!values.type) {
      errors.type = "SelectType is required!";
    }
    onSubmitHandle();

    return errors;
  };

  return (
    <div>

      <Button
        variant="contained"
        sx={{ width: "5%" }}
        onClick={handleClickOpen}

        style={{
          top: "38px",
          width: "190px",
          backgroundColor: "#57C4BE",
          color: "white",
        }}
        startIcon={<AddBoxIcon />}
      >
        Avail Compoff
      </Button>
      <BootstrapDialog
        onClose={handleClickClose}
        maxWidth="sm"
        fullWidth
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <form>
          <Card style={{ boxShadow: "5px 10px 18px #888888", padding: 10 }}>
            <Box                                          //boxShadow:"5px 10px 18px #888888"
              component="form"
              sx={{
                "& > :not(style)": {
                  m: 0,
                  width: "96%",
                  marginLeft: "1ch",
                  marginTop: "1ch",
                },
              }}
            >
              <Chip
                label=" Avail Compoff"
                variant="outlined"
                style={{
                  marginLeft: "27%",
                  width: "240px",
                  marginBottom: "10px",
                  fontSize: "20px",
                  fontWeight: "600",
                }}
              />

              <Typography>Select Type</Typography>
              <Select
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Select Type"
                label="Select Type"
                value={selectType}
                onChange={(e) => setSelectType(e.target.value)}
                required
              >

                {options.leave_type.choices.map((name) => (
                  <MenuItem value={name.value}>{name.display_name}</MenuItem>
                ))}


              </Select>
              {selectType === null ? <p style={{ color: "red" }}>{formErrors.type}</p> : ''}

              <Typography>From Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="Form Date"
                  value={Fromdate}
                  onChange={(e) => setFromdate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => <TextField size="small" {...params} />}
                  required
                />
              </LocalizationProvider>
              {Fromdate === null ? <p style={{ color: "red" }}>{formErrors.from_date}</p> : ''}


              <Typography>To Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="To Date"
                  value={Todate}
                  onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange2}
                  renderInput={(params) => <TextField size="small" {...params} />}
                  required
                />
              </LocalizationProvider>
              {Todate === null ? <p style={{ color: "red" }}>{formErrors.to_date}</p> : ''}

              <Typography>Comment</Typography>
              <TextareaAutosize
                label="Hardware Requirement"
                aria-label="minimum height"
                minRows={3}
                //   placeholder="Hardware Requirement"
                style={{ width: "96%" }}
                variant="outlined"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              {comment === null ? <p style={{ color: "red" }}>{formErrors.comments}</p> : ''}

              <DialogActions>
                <Button autoFocus onClick={handleSubmit} style={{ backgroundColor: "#20ad96", color: "white", left: "249px" }}>
                  Apply
          </Button>
                <Button style={{ backgroundColor: "#20ad96", color: "white", marginLeft: "269px", width: "100px" }}
                  onClick={handleClickClose}>
                  Cancel
          </Button>
              </DialogActions>
            </Box>
          </Card>
        </form>
      </BootstrapDialog>
      {/* </DialogContent> */}




    </div>
  );
}
