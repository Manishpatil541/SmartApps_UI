import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import { Button } from '@mui/material';
import { Link } from "react-router-dom";
import Grid from '@mui/material/Grid';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import RequirementDialog from './Dialog';
import stockData from './data.json';
import Container from '@mui/material/Container';
import { FormControl } from '@mui/material';
import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import DetailPage from './Detail';

export default function Blog() {

  const [open, setOpen] = React.useState(false);
  const [toDate, setToDate] = React.useState(null);

  const handleClose = () => {
    setOpen(false);
};

  const bull = (
    <Box
      component="span"
      sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }} >
      •
    </Box>
  );
  // console.log(stockData[0].title)


  
function dictionary(n){

  let d = {}
  for(let i= 1; i<=n; i++){
    d[i] = i*i
  }
  return d
  
  }

  console.log(dictionary(4))



  const ITEM_HEIGHT = 48;
  const ITEM_PADDING_TOP = 8;
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 180,
      },
    },
  };
  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    borderRadius: "20px",
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
  }));



  return (
    <Box sx={{ flexGrow: 1, height: 50, marginTop: 2, marginLeft: 8 }}>
      <Grid container spacing={3}>
        <Grid item xs={3}>
          <Item>
            <List
              sx={{
                marginTop: 0.5,
                marginLeft: 0.5, width: '100%',
                borderRadius: "20px", maxWidth: 330,
                bgcolor: '#e3f2fd', position: 'relative',
                overflow: 'auto',
                maxHeight: 630,
                '& ul': { padding: 0 },
              }}
              subheader={<li />}>
              {stockData.map((data) => (
                <ListItem alignItems="flex-start">
                  <Card sx={{ minWidth: 275, backgroundColor: "#f5f5f5" }}>
                    <CardContent>
                      <Typography sx={{ fontSize: 14, fontWeight: 100 }} color="text.secondary" gutterBottom>
                        {data.date}
                      </Typography>
                      <Typography variant="h5" component="div">
                        {data.title}
                      </Typography>
                      <br />
                      <Typography sx={{ mb: 1.5 }} color="text.secondary">
                        {data.tools}
                      </Typography>
                      <Typography variant="body2">
                        {/* {data.description(10, MAX_LENGTH)} */}
                        {`${data.description.substring(0, 100)}...`}
                        <br />
                        <br />
                        {data.tools}
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button variant="outlined" size="small"> <Link to={`/pmt/${data.id}`}>
                        View Details
                      </Link></Button>
                    </CardActions>
                  </Card>
                </ListItem>
              ))}
            </List>
          </Item>
        </Grid>

        <Grid item xs={5}>
          <Item >
            <Typography paragraph>
              <Typography sx={{ marginTop: "50px", backgroundColor: "#e1bee7", borderRadius: "18px" }} variant="h4" component="div">
                React JS Developper
              </Typography>
              <Typography variant="h6" component="div">
                volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra
                tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis
                sed odio morbi. Euismod lacinia at quis risus sed vulputate odio.{bull} Dev
              </Typography>
              <Divider>
                <Chip sx={{ backgroundColor: "#b2dfdb", borderRadius: "18px" }} label="Details" />
              </Divider>
              Consequat mauris nunc congue nisi vitae suscipit. Fringilla est ullamcorper
              eget nulla facilisi etiam dignissim diam. Pulvinar elementum integer enim
              neque volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra
              tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis
              sed odio morbi. Euismod lacinia at quis risus sed vulputate odio. Morbi
              tincidunt ornare massa eget egestas purus viverra accumsan in. In hendrerit
              gravida rutrum quisque non tellus orci ac. Pellentesque nec nam aliquam sem

            </Typography>
            <Divider>
              <Chip sx={{ backgroundColor: "#b2dfdb", borderRadius: "35px" }} label="Details" />
            </Divider>
            <Typography variant="h6" component="div">
              volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra
              tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis
              sed odio morbi. Euismod lacinia at quis risus sed vulputate odio.{bull} Dev
            </Typography>
          </Item>
        </Grid>

        <Grid sx={{ marginRight: 2 }} item xs={3}>

          <Item>
          <RequirementDialog />

            <Container sx={{ width: "350px", marginBottom:"10px" }} maxWidth="sm">
              <TextField
                sx={{ marginTop: "5px" }}
                size='small'
                fullWidth id="outlined-basic"
                label="Title"
                multiline
                variant="outlined" />

              <TextField
                sx={{ marginTop: "10px" }}
                size='small'
                fullWidth
                id="outlined-basic"
                multiline
                rows={2}
                label="Skil/Tools Required" variant="outlined" />
              <TextField
                sx={{ marginTop: "10px" }}
                size='small'
                fullWidth
                id="outlined-basic"
                multiline
                rows={5}
                label="Roles & Responsibilities"
                variant="outlined" />
              <TextField
                //  InputProps={ }
                sx={{ marginTop: "10px" }}
                size='small'
                fullWidth
                id="outlined-basic"
                label="Recriter Details"
                multiline
                rows={2}
                variant="outlined" />
              <FormControl sx={{ marginTop: "10px" }} fullWidth size="small">
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DateTimePicker
                    label="Start Date "
                    sx={{ backgroundColor: "white" }}
                    value={toDate}
                    onChange={(newValue) => {
                      setToDate(newValue);
                    }}
                    renderInput={(params) => <TextField size='small' {...params} />}
                  />
                </LocalizationProvider>
              </FormControl>

            </Container>
            <Button onClick={handleClose}>Close</Button>
                        <Button onClick={handleClose}>Post</Button>

          </Item>
        </Grid>

      </Grid>
    </Box>

  );
}


