import  React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import LeaveAvailability from './leaveavailability';
import LeaveHistory from './leavehistory';
import LeaveProvider from './LeaveProvider';
import TabPanel from '@mui/lab/TabPanel';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';

function CreateLeaves() {
const [ value, setValue ] = React.useState(0);

	const handleChange = (event, newValue) => {
		setValue(newValue);
	};
	return (
		<Box sx={{ width: '100%', bgcolor: 'background.paper' }}>
			<TabContext value={value}>
				<Box sx={{ borderBottom: 1, borderColor: 'primary' }}>
					<TabList textColor="secondary" indicatorColor="secondary" onChange={handleChange} centered>
						<Tab label="Leave Application" value="1" />
						<Tab label="Leave Availability" value="2" />
					</TabList>
				</Box>
				<TabPanel value="1">
					<LeaveHistory />
				</TabPanel>
				<TabPanel value="2">
					<LeaveAvailability />
				</TabPanel>
			</TabContext>
		</Box>
	);
}

export default () => {
	return (
		<LeaveProvider>
			<CreateLeaves />
		</LeaveProvider>
	);
};
