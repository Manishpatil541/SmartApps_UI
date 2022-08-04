import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import stockData from './data.json';


const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

export default function DetailPage(id) {

    const bull = (
        <Box
          component="span"
          sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}>
          •
        </Box>
      );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Item>
             <Typography paragraph>
              <Typography sx={{ marginTop: "50px", backgroundColor: "#e1bee7", borderRadius: "18px" }} variant="h4" component="div">
                 {stockData[0].title}
              </Typography>
              <br />
              <Typography variant="h6" component="div">
                Requirement:  {stockData[0].tools}
              </Typography>
              <br />
              <Divider>
                <Chip sx={{ backgroundColor: "#b2dfdb", borderRadius: "18px" }} label="Details" />
              </Divider>
                   <strong>Details</strong>:  {stockData[0].description}
            </Typography>
            <Divider>
              <Chip sx={{ backgroundColor: "#b2dfdb", borderRadius: "35px" }} label="Details" />
            </Divider>
            <Typography variant="h6" component="div">
            Recriter Details:  {stockData[0].RecriterDetails}
            <p>
            Date:  {stockData[0].date}
            </p>
           
              
            </Typography>
            </Item>
        </Grid>
       
      </Grid>
    </Box>
  );
}
