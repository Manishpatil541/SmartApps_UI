import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { Card } from '@mui/material';



const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#ffb74d',
    ...theme.typography.body2,
    padding: theme.spacing(1),
     textalign: 'center',
    color: theme.palette.text.secondary,
  }));

  const Item1 = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff176',
    ...theme.typography.body2,
    padding: theme.spacing(1),
     textalign: 'center',
    color: theme.palette.text.secondary,
  }));

  const Item2 = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#64b5f6',
    ...theme.typography.body2,
    padding: theme.spacing(1),
     textalign: 'center',
    color: theme.palette.text.secondary,
  }));

  const Item3 = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#00e676',
    ...theme.typography.body2,
    padding: theme.spacing(1),
     textalign: 'center',
    color: theme.palette.text.secondary,
  }));

  const Item4 = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#e64a19',
    ...theme.typography.body2,
    padding: theme.spacing(1),
     textalign: 'center',
    color: theme.palette.text.secondary,
  }));

  const Item5 = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#9575cd',
    ...theme.typography.body2,
    padding: theme.spacing(1),
     textalign: 'center',
    color: theme.palette.text.secondary,
  }));

  const Item6 = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#b0bec5',
    ...theme.typography.body2,
    padding: theme.spacing(1),
     textalign: 'center',
    color: theme.palette.text.secondary,
  }));

  const Item7 = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#f48fb1',
    ...theme.typography.body2,
    padding: theme.spacing(1),
     textalign: 'center',
    color: theme.palette.text.secondary,
  }));

  const Item8 = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#64ffda',
    ...theme.typography.body2,
    padding: theme.spacing(1),
     textalign: 'center',
    color: theme.palette.text.secondary,
  }));


export default function Field() {
    return (
        // <Card style={{ maxWidth: 2000, padding: "20px 5px", margin: "0 auto",border:"1px solid black" }}>
        <Box sx={{ flexGrow: 1 ,position:"relative"}} className="grid">
      <Grid container spacing={2}>
      <Grid item xs={12} sm={8} xl={1.5} lg={2}  >
          <Item>Leave Requested</Item>
        </Grid>
        <Grid item xs={12} sm={8} xl={1.5} lg={2}  >
          <Item1>Leave Approved</Item1>
        </Grid>
        <Grid item xs={12} sm={8} xl={1.5} lg={2}  >
          <Item2>Half Day Leave Approved</Item2>
        </Grid>
        <Grid item xs={12} sm={8} xl={1} lg={2}  >
          <Item3>Hours Filled</Item3>
        </Grid>
        <Grid item xs={12} sm={8} xl={1.5} lg={2}  >
          <Item4>Hours Not Filled</Item4>
        </Grid>
        <Grid item xs={12} sm={8} xl={0.8} lg={2}  >
          <Item5>Holiday</Item5>
        </Grid>
        <Grid item xs={12} sm={8} xl={0.8} lg={2}  >
          <Item6>Weekend</Item6>
        </Grid>
        <Grid item xs={12} sm={8} xl={1.7} lg={2}  >
          <Item7>Compoff Leave Requested</Item7>
        </Grid>
        <Grid item xs={12} sm={8} xl={1.6} lg={2}  >
          <Item8>Compoff Leave Approved</Item8>
        </Grid>
      </Grid>
    </Box>
    // </Card>
    )

    }


// const rows = [
//     {
//       id: 1,
//       username: '@MUI',
//       age: 20,
//     },
//   ];

    
