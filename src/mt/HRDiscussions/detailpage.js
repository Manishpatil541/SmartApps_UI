import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Card from "@mui/material/Card";
import FormControl from "@mui/joy/FormControl";
import Textarea from "@mui/joy/Textarea";
import "@fontsource/public-sans";
import { CardHeader, TextField } from "@mui/material";

import HRDService from "./hrdservice";

const hrdservice = new HRDService();

export default function Detailpage() {
  const [deatils, setDetails] = useState({});
  const { pk } = useParams();

  const getData = () => {
    hrdservice
      .getDetails(pk)
      .then((res) => setDetails(res))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    getData();
  }, []); //eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div style={{position:'relative',top:'90px'}}>
      <CardHeader
        style={{ display: "Flex", textAlign: "center"}}
        title={
          <h3 style={{ color: "Blue" }}>Employer & Employee Discussions</h3>
        }
      ></CardHeader>
      <Card style={{ marginLeft: "30%", marginRight: "30%", }}>
        <form>
          <FormControl style={{ margin: 10 }}>
            <label htmlFor="discussion_topic">Discussion Topic</label>
            <TextField
              name="discussion_topic"
              type="text"
              value={deatils.discussion_topic}
            />
          </FormControl>
          <FormControl style={{ margin: 10 }}>
            <label htmlFor="employee_id">Employee ID</label>
            <TextField
              name="employee_id"
              type="number"
              value={deatils.employee_id}
            />
          </FormControl>
          <FormControl style={{ margin: 10 }}>
            <label htmlFor="employee_name">Employee Name</label>
            <TextField
              name="employee_name"
              type="text"
              value={deatils.employee_name}
            />
          </FormControl>
          <FormControl style={{ margin: 10 }}>
            <label htmlFor="description">Description</label>
            <Textarea
              name="description"
              minRows={3}
              value={deatils.description}
            />
          </FormControl>
        </form>
      </Card>
    </div>
  );
}
