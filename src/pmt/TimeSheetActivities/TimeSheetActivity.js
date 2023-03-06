
import React, { useContext } from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import { OutlinedInput } from "@mui/material";
import {
  FormControl,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Table } from "react-bootstrap";
import { TableContainer } from "@mui/material";
import "./TimeSheet.css";
import Button from "@mui/material/Button";
import ProjectService from "../service";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import { ToastContext } from "../../providers/ToastProvider";


const projectService = new ProjectService();

export default function TimeSheetActivity() {
  const [activity, setActivity] = React.useState("");
  const [activityData, setActivityData] = React.useState([]);
  const [user, setUser] = React.useState("");
  const toast = useContext(ToastContext);

  const [options, setOptions] = React.useState({
    user_type: { choices: [] },
  });

  const getData = () => {
    projectService
      .getTimeSheetActivityData()
      .then((res) => setActivityData(res.data))
      .catch((err) => console.error(err));
  };

  React.useEffect(() => {
    getData();
  }, []);

  const onSubmitHandle = () => {
    const data = {
      activity_name: activity,
      user_type: user,
    };
    projectService
      .postTimeSheetActivity(data)
      .then((_) => {
        setActivity("");
        setUser("");
        toast.showSuccess("Activity Added  Succssfully !!!!");
        getData();
      })
      .catch((err) => {
        console.error(err);
      });
  };



  const getOptions = () => {
    projectService
      .getTimeSheetActivityOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getOptions();
  }, []);

  const ITEM_HEIGHT = 48;
  const ITEM_PADDING_TOP = 8;
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 80,
      },
    },
  };

  const deleteActivity = (id) => {
    projectService
      .deleteActivityRow(id)
      .then(() => {
        toast.showError("Activity Deleted  Succssfully !!!!");
        getData();
      })

  };

  return (
    <div style={{ position: "relative", top: "120px" }}>
      <Card style={{ padding: "0px ", margin: "0 auto" }}>
        <CardContent>
          <form>
            <Grid container spacing={1}>
              <Grid xs={12} sm={2} item>
                <FormControl sx={{ m: 1 }} size="small">
                  <InputLabel id="demo-simple-select-helper-label">
                    User
                  </InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    label="Project Name"
                    sx={{ width: "150px" }}
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                    input={<OutlinedInput label="Location" />}
                    MenuProps={MenuProps}
                  >
                    {options.user_type.choices.map((name) => (
                      <MenuItem key={name.value} value={name.value}>
                        {name.display_name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid xs={12} sm={2} item>
                <TextField
                  sx={{ m: 1, width: "150px" }}
                  placeholder="Activity"
                  label=" Activity"
                  variant="outlined"
                  size="small"
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={2}>

                <Button sx={{ marginTop: "10px" }}
                  onClick={onSubmitHandle}
                  variant="contained"
                  color="primary"
                  align="left"
                  size="small" >
                  Add
                </Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>

      {/* <Grid container spacing={2} sx={{
        padding: "15px", display: "flex",
        flexFlow: "wrap row",
        flexDirection: "row"
      }}>

        <Grid item xs={2}>
          <FormControl fullWidth size="small">
            <InputLabel
              sx={{ textAlign: "center", alignContent: "center" }}
              id="demo-simple-select-label"
            >
              {" "}
              User
            </InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              label="Project Name"
              sx={{ width: "220px" }}
              value={user}
              onChange={(e) => setUser(e.target.value)}
              input={<OutlinedInput label="Location" />}
              MenuProps={MenuProps}
            >
              {options.user_type.choices.map((name) => (
                <MenuItem key={name.value} value={name.value}>
                  {name.display_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={2}>
          <TextField
            size="small"
            sx={{ width: "200px" }}
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            id="outlined-basic"
            label="Activity"
            variant="outlined"
          />
        </Grid>
        <Grid item xs={2}>
          <Button
            sx={{ marginTop: "5px" }}
            onClick={onSubmitHandle}
            variant="contained"
            color="primary"
            size="small"
          >
            ADD
          </Button>
        </Grid>
      </Grid> */}

      <div className="float" style={{ display: "flex", height: "fitContent" , position: "relative", top: "120px" }}>
        <Typography
          variant="h5"
          // marginLeft="100px"
          id="tableTitle"
          padding="1px"
          marginLeft="40%"

          color="black"
        >
          TimeSheet Activity
        </Typography>
      </div>

      <TableContainer sx={{ padding: "50px" }} component={Paper} style={{ position: "relative", top: "120px" }}>
        <Table>
          <TableHead>
            <TableRow
              sx={{
                "& .MuiTableCell-root": {
                  fontWeight: 600,
                },
              }}
              style={{ backgroundColor: "#57C4BE" }}
            >
              <TableCell sx={{ fontSize: "14px" }}> Sl.no</TableCell>
              <TableCell sx={{ fontSize: "14px" }}>
                TimeSheet Activity
              </TableCell>
              <TableCell sx={{ fontSize: "14px" }}>User </TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Created By</TableCell>
              <TableCell sx={{ fontSize: "14px" }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {activityData.map((activityData) => (
              <TableRow>
                <TableCell sx={{ fontSize: "16px" }}>
                  {activityData.id}{" "}
                </TableCell>
                <TableCell sx={{ fontSize: "16px" }}>
                  {activityData.activity_name}{" "}
                </TableCell>
                <TableCell sx={{ fontSize: "16px" }}>
                  {activityData.user_type}{" "}
                </TableCell>
                <TableCell sx={{ fontSize: "16px" }}> </TableCell>
                <TableCell sx={{ fontSize: "16px" }}>
                  <Button
                    onClick={() => deleteActivity(activityData.id)}
                    variant="outlined"
                    color="error"
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
