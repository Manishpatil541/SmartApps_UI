import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import { Button } from '@mui/material';
import Grid from '@mui/material/Grid';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import TextField from '@mui/material/TextField';
import RequirementDialog from './Dialog';
import  stockData  from './data.json';


export default function Blog() {

  const [open, setOpen] = React.useState(false);
  const bull = (
    <Box
      component="span"
      sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }} >
      •
    </Box>
  );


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
    borderRadius:"20px",
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
  }));

  

  return (
    <Box sx={{ flexGrow: 1, height: 50, marginTop: 2, marginLeft: 8 }}>
      <Grid container spacing={3}>
        <Grid item xs>
          <Item>
          
              <RequirementDialog/>
            
            <List
              sx={{
                marginTop: 0.5, marginLeft: 0.5, width: '100%', borderRadius:"20px", maxWidth: 330, bgcolor: '#e3f2fd', position: 'relative',
                overflow: 'auto',
                maxHeight: 630,
                '& ul': { padding: 0 },
              }}
              subheader={<li />}>

              <ListItem alignItems="flex-start">
                <Card sx={{ minWidth: 275, backgroundColor: "#f5f5f5" }}>
                  <CardContent>
                    <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
                      Word of the Day
                    </Typography>
                    <Typography variant="h5" component="div">
                      New Blog{bull}Description{bull}lent
                    </Typography>
                    <Typography sx={{ mb: 1.5 }} color="text.secondary">
                      adjective
                    </Typography>
                    <Typography variant="body2">
                      well meaning and kindly. well meaning and kindly.
                      <br />
                      {'"a benevolent smile"'}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small">Learn More</Button>
                  </CardActions>
                </Card>

              </ListItem>

              <ListItem alignItems="flex-start">
                <Card sx={{ minWidth: 275, backgroundColor: "#f5f5f5" }}>
                  <CardContent>
                    <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
                      Word of the Day
                    </Typography>
                    <Typography variant="h5" component="div">
                      New Blog{bull}Description{bull}lent
                    </Typography>
                    <Typography sx={{ mb: 1.5 }} color="text.secondary">
                      adjective
                    </Typography>
                    <Typography variant="body2">
                      well meaning and kindly. well meaning and kindly.
                      <br />
                      {'"a benevolent smile"'}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small">Learn More</Button>
                  </CardActions>
                </Card>

              </ListItem>

              <ListItem alignItems="flex-start">
                <Card sx={{ minWidth: 275, backgroundColor: "#f5f5f5" }}>
                  <CardContent>
                    <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
                      Word of the Day
                    </Typography>
                    <Typography variant="h5" component="div">
                      New Blog{bull}Description{bull}lent
                    </Typography>
                    <Typography sx={{ mb: 1.5 }} color="text.secondary">
                      adjective
                    </Typography>
                    <Typography variant="body2">
                      well meaning and kindly. well meaning and kindly.
                      <br />
                      {'"a benevolent smile"'}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small">Learn More</Button>
                  </CardActions>
                </Card>

              </ListItem>

              <ListItem alignItems="flex-start">
                <Card sx={{ minWidth: 275, backgroundColor: "#f5f5f5" }}>
                  <CardContent>
                    <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
                      {stockData.title}
                    </Typography>
                    <Typography variant="h5" component="div">
                      New Blog{bull}Description{bull}lent
                    </Typography>
                    <Typography sx={{ mb: 1.5 }} color="text.secondary">
                      adjective
                    </Typography>
                    <Typography variant="body2">
                      well meaning and kindly. well meaning and kindly.
                      <br />
                      {'"a benevolent smile"'}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small">Learn More</Button>
                  </CardActions>
                </Card>

              </ListItem>


            </List>
          </Item>
        </Grid>

        <Grid item xs={6}>
          <Item >
            <Typography  paragraph>
              <Typography sx={{marginTop:"50px"}} variant="h4" component="div">
                New Blog Details{bull} Dev
              </Typography>
              <Typography variant="h6" component="div">
                volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra
                tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis
                sed odio morbi. Euismod lacinia at quis risus sed vulputate odio.{bull} Dev
              </Typography>
              <Divider>
                <Chip label="Details" />
              </Divider>
              Consequat mauris nunc congue nisi vitae suscipit. Fringilla est ullamcorper
              eget nulla facilisi etiam dignissim diam. Pulvinar elementum integer enim
              neque volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra
              tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis
              sed odio morbi. Euismod lacinia at quis risus sed vulputate odio. Morbi
              tincidunt ornare massa eget egestas purus viverra accumsan in. In hendrerit
              gravida rutrum quisque non tellus orci ac. Pellentesque nec nam aliquam sem
              et tortor. Habitant morbi tristique senectus et. Adipiscing elit duis
              tristique sollicitudin nibh sit. Ornare aenean euismod elementum nisi quis
              eleifend. Commodo viverra maecenas accumsan lacus vel facilisis. Nulla
              posuere sollicitudin aliquam ultrices sagittis orci a.
            </Typography>
            <Divider>
              <Chip label="Details" />
            </Divider>
            <Typography variant="h6" component="div">
              volutpat ac tincidunt. Ornare suspendisse sed nisi lacus sed viverra
              tellus. Purus sit amet volutpat consequat mauris. Elementum eu facilisis
              sed odio morbi. Euismod lacinia at quis risus sed vulputate odio.{bull} Dev
            </Typography>
          </Item>
        </Grid>

        <Grid sx={{marginRight:3}} item xs>
          <Item>
            <TextField id="outlined-textarea" rows={4} multiline label="Enter Details" variant="outlined" />
            <TextField sx={{ margin:"10px"   }}
              id="outlined-textarea"
              rows={4}
              multiline
              label="Enter Details" variant="outlined" />

          </Item>
        </Grid>
      </Grid>
    </Box>

  );
}




