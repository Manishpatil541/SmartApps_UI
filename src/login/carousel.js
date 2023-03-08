import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MobileStepper from '@mui/material/MobileStepper';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import SwipeableViews from 'react-swipeable-views';
import { autoPlay } from 'react-swipeable-views-utils';
import img1 from "../assets/8.JPG";
import img2 from "../assets/11.jpg";
import img3 from "../assets/21.JPG";
import img4 from "../assets/31.jpg";
import img5 from "../assets/41.jpg";
import img6 from "../assets/Ayudh-pooja-2.jpg";
import img7 from "../assets/61.jpg";
import "./frontPageHeader.css";

const AutoPlaySwipeableViews = autoPlay(SwipeableViews);

const images = [
  {
    label: 'Abbi valley Resort',
    imgPath:img1,
  },
  {
    label: 'Womens Day Celebration in Office',
    imgPath:img2,
  },
  {
    label: 'God Mahalakshmi',
    imgPath:img3,
  },
  {
    label: 'Company Outing',
    imgPath:img4,
  },
  {
    label: 'Company Outing',
    imgPath:img5,
  },
  {
    label: 'Dussehra & Ayudha Pooja Celebration in office',
    imgPath:img6,
  },
  {
    label: 'Vara Mahalakshmi pooja in office',
    imgPath:img7,
  },
];

function Images() {
  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);
  const maxSteps = images.length;

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleStepChange = (step) => {
    setActiveStep(step);
  };

  return (
    <Box sx={{ maxWidth: 500, flexGrow: 1 }}>
      <Paper
        square
        elevation={7}
        sx={{
          // display: 'flex',
          // alignItems: 'center',
          height: 35,
          // pl: 10,
          backgroundColor: "rgb(242 81 22)",
          color:'white'
          
        }}
      >
        <h3 style={{textAlign:'center'}}>Events</h3>
      </Paper>
      
      <AutoPlaySwipeableViews
        axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
        index={activeStep}
        onChangeIndex={handleStepChange}
        enableMouseEvents
      >
        {images.map((step, index) => (
          <div key={step.label} class="image-container">
            {Math.abs(activeStep - index) <= 2 ? (
              <Box
                component="img"
                sx={{
                  height: 255,
                  display: 'block',
                  maxWidth: 500,
                  overflow: 'hidden',
                  width: '100%',
                }}
                src={step.imgPath}
                alt={step.label}
              />
              
            ) : null}
            <div class="caption">{step.label}</div>
          </div>
          
        ))}
      </AutoPlaySwipeableViews>
    </Box>
  );
}

export default Images;
