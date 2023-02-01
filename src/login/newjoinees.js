import { Card, Grid, Paper } from "@mui/material";
import React, { useEffect, useRef } from "react";
import { useState } from "react";
import FrontpageService from "./frontpageservice";

const frontpageservice = new FrontpageService();
function Newjoinees() {
  const [name, setName] = useState([]);
  const [isHovered, setIsHovered] = useState(false);
  const marqueeRef = useRef(null);
  const marqueeRef1 = useRef(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    marqueeRef.current.stop();
    marqueeRef1.current.stop();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    marqueeRef.current.start();
    marqueeRef1.current.start();
  };

  const getList = () => {
    frontpageservice
      .getNewEmployees(`/api/new_hires/`)
      .then((res) => setName(res))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getList();
  }, []);

  return (
    <div>
      {name.map((person, index) => {
        const {
          avatar,
          department,
          work_zone,
          username,
          employee_id,
          designation_name,
        } = person;
        return (
          <div>
            <Grid
              container
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              {index % 2 !== 0 && (
                <marquee
                  direction="left"
                  ref={marqueeRef}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <Paper
                    sx={{
                      width: "auto",
                      height: "120px",
                      backgroundColor: "#CCF4F2",
                    }}
                    elevation={4}
                  >
                    <img src={avatar} width="100px" height="100px" />
                    <div
                      style={{
                        position: "relative",
                        bottom: "80px",
                        left: "40px",
                      }}
                    >
                      <p style={{ textAlign: "center" }}>
                        <b>Name :- {username}</b>
                      </p>
                      <p style={{ textAlign: "center" }}>
                        <b>Designation :- {designation_name}</b>
                      </p>
                    </div>
                  </Paper>
                </marquee>
              )}
            </Grid>
            <Grid
              container
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              {index % 2 == 0 && (
                <marquee
                  direction="right"
                  ref={marqueeRef1}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <Paper
                    sx={{
                      width: "auto",
                      height: "120px",
                      backgroundColor: "#CCF4F2",
                    }}
                    elevation={4}
                  >
                    <img src={avatar} width="100px" height="100px" />
                    <div
                      style={{
                        position: "relative",
                        bottom: "80px",
                        left: "40px",
                      }}
                    >
                      <p style={{ textAlign: "center" }}>
                        <b>Name :- {username}</b>{" "}
                      </p>
                      <p style={{ textAlign: "center" }}>
                        <b>Designation :- {designation_name}</b>
                      </p>
                    </div>
                  </Paper>
                </marquee>
              )}
            </Grid>
            <br />
          </div>
        );
      })}
    </div>
  );
}

export default React.memo(Newjoinees);
