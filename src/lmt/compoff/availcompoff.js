import React from 'react'
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import Button from "@mui/material/Button";

function Availcompoff() {
    return (
        <div>
             <Card
            style={{ maxWidth: 700, padding: "20px 5px", margin: "0 auto" }}
          >
            <Box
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
              <Typography style={{ padding: 10 }} gutterBottom variant="h5">
                Avail Compoff
              </Typography>

              <Typography>Select Type</Typography>
              <Select
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Select Type"
                label="Select Type"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              >
                
             </Select>

              <Typography>From Date</Typography>
              <TextField
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Form Date"
                type="date"
                // value={Fromdate}
                // onChange={(e) => setFormdate(e.target.value)}
                required
              />
              <Typography>To Date</Typography>
              <TextField
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="To Date"
                type="date"
                // value={Todate}
                // onChange={(e) => setTodate(e.target.value)}
                required
              />
              <Typography>Comment</Typography>
              <TextareaAutosize
                label="Hardware Requirement"
                aria-label="minimum height"
                minRows={3}
                //   placeholder="Hardware Requirement"
                style={{ width: "96%" }}
                variant="outlined"
                // value={comment}
                // onChange={(e) => setcomment(e.target.value)}
              />
              <Button>Apply</Button>
            </Box>
          </Card>
        </div>
    )
}

export default Availcompoff
