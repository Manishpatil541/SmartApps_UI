import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import LeaveAvailability from '../EmployeeLeaves/LeaveAvailability';
import LeaveHistory from '../EmployeeLeaves/LeaveHistory';
import LeaveProvider from '../EmployeeLeaves/LeaveProvider';
import TabPanel from '@mui/lab/TabPanel';

import TabList from '@mui/lab/TabList';
import PropTypes from "prop-types";
import { Typography } from '@mui/material';
function CreateLeaves() {
	const [value, setValue] = useState(0);

	const handleChange = (event, newValue) => {
		setValue(newValue);
	};

	function TabPanel(props) {
		const { children, value, index, ...other } = props;
		return (
			<div
				role="tabpanel"
				hidden={value !== index}
				id={`simple-tabpanel-${index}`}
				aria-labelledby={`simple-tab-${index}`}
				{...other}
			>
				{value === index && (
					<Box sx={{ p: 3 }}>
						<Typography>{children}</Typography>
					</Box>
				)}
			</div>
		);
	}

	TabPanel.propTypes = {
		children: PropTypes.node,
		index: PropTypes.number.isRequired,
		value: PropTypes.number.isRequired
	};

	function a11yProps(index) {
		return {
			id: `simple-tab-${index}`,
			"aria-controls": `simple-tabpanel-${index}`
		};
	}
	return (
		<Box sx={{ width: "100%" }}>
			<Box
				sx={{ borderBottom: 1, borderColor: "divider" }}
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "center"
				}}
			>
				<Tabs
					className="applycompoff"
					value={value}
					onChange={handleChange}
					aria-label="basic tabs example"
				>
					<Tab
						sx={{ marginRight: "10px", borderRadius: "15px" }}
						label="Leave Application"
						{...a11yProps(0)}
					/>
					<Tab
						sx={{ marginRight: "10px", borderRadius: "15px" }}
						label="Leave Availability"
						{...a11yProps(1)}
					/>

				</Tabs>
			</Box>
			<TabPanel value={value} index={0}>
				<LeaveHistory  />
			</TabPanel>
			<TabPanel value={value} index={1}>
				<LeaveAvailability />
			</TabPanel>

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
