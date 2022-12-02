import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";


import { useFormData } from '../../common/field';
import UserService from "./userservice";



const userservice = new UserService();




function EditUser({ profile }) {
    const [options, setOptions] = useState({
        work_zone: { choices: [] },
        employee_type: { choices: [] },
        role: { choices: [] },
        primarygroup: { choices: [] },
        reports_to: { choices: [] },
        designation: { choices: [] },
        sex: { choices: [] },
        material_status: { choices: [] },
        groups: { choices: [] },
    })

    const [avatar, setAvatar] = useState({})

    const [profileDetails, , handleOnChange] = useFormData(profile);


    let navigate = useNavigate();

    const getOptions = () => {
        userservice
            .getUserOptions()
            .then((data) => {
                setOptions(data.options);
            })
            .catch((err) => console.error(err));
    };

    useEffect(() => {
        getOptions();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps


    const updateProfile = (e) => {
        userservice
            .updateUser(profile.id, profileDetails)
            .then((profile) => navigate("/mt/edit-user/" + profile.id))
            .catch((error) => {
                console.log(error);
            });

        e.preventDefault();
    };


    console.log(profileDetails)

    return (
        <h1> Helloooooooooooooo</h1>
    )
}

export default EditUser;