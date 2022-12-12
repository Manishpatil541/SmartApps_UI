import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Checkbox } from "primereact/checkbox";
import { Dropdown } from "primereact/dropdown";
import Avatar, { Edit } from "../../profile/Avatar";
import { ToastContext } from "../../providers/ToastProvider"
import FormControlLabel from '@mui/material/FormControlLabel';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import UserService from "./userservice";

const userservice = new UserService();

function EditUser() {
    const [profileOptions, setProfileOptions] = useState({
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
    const { pk } = useParams()
    const [profileDetails, setProfileDetails] = useState({});
    const [imgData, setImgData] = useState({
        imgPreviewUrl: null,
    });

    const [editedProfile, setEditedProfile] = useState({});
    const [disabled, setDisabled] = useState(true);
    const toast = useContext(ToastContext);

    const getOptions = () => {
        userservice
            .getUserOptions()
            .then((data) => {
                setProfileOptions(data.options);
            })
            .catch((err) => console.error(err));
    };

    const getUserProfile = () => {
        userservice
            .getProfileDetails(pk)
            .then((res) => setProfileDetails(res))
            .catch((error) => {
                console.log(error);
            });
    };

    useEffect(() => {
        getOptions();
        getUserProfile();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    console.log(profileDetails)

    console.log(profileDetails?.username)

    const handleOnChange = (e) => {
        setEditedProfile({
            ...editedProfile,
            [e.target.name]: e.target.value,
        });
        setProfileDetails({
            ...profileDetails,
            [e.target.name]: e.target.value,
        });
    };

    const handleOnClick = () => {
        let form_data = new FormData();

        if (editedProfile.avatar) {
            form_data.append(
                "avatar",
                editedProfile.avatar,
                editedProfile.avatar.name
            );

            // delete avatar in editedProfile to avoid duplication in next step
            delete editedProfile.avatar;
        }

        Object.entries(editedProfile).forEach(([k, v]) => {
            // iterate through edited details to add in form data
            form_data.append(k, v);
        });

        userservice
            .updateUser(pk, form_data)
            .then((_) => {
                toast.showSuccess("saved");
            })
            .catch((err) => console.error(err))
            .finally(() => {
                setDisabled(true);
                getUserProfile();
            });
    };

    const photoUpload = (e) => {
        e.preventDefault();
        const reader = new FileReader();
        const file = e.target.files[0];
        reader.onloadend = () => {
            setEditedProfile({
                avatar: file,
            });
            setImgData({
                imgPreviewUrl: reader.result,
            });
        };

        reader.readAsDataURL(file);
    };

    return (
        <div className="header">
            <div className="row">
                <h3 className="col mb-4">
                    <strong> User Information</strong>
                </h3>
                <div className="col">
                    <button
                        className={disabled ? "btn btn-primary" : "btn btn-success"}
                        onClick={() => setDisabled(!disabled)}
                    >
                        <span>
                            <i className="pi pi-user-edit" />
                        </span>{" "}
                        Edit
                    </button>
                </div>
            </div>
            <div className="grid nested-grid">
                <div className="col-12 md:col-2">
                    {disabled ? (
                        <Avatar alt="Profile Avatar" src={profileDetails.avatar} />
                    ) : (
                        <Edit
                            src={imgData.imgPreviewUrl}
                            onImageUpload={photoUpload}
                            // disabled={disabled}
                            uploaded={imgData.imgPreviewUrl ? true : false}
                        />
                    )}
                </div>
                <div className="col-10">
                    <div className="grid p-fluid">
                        <div className="col-12 md:col-6">
                            <div className="p-inputgroup">
                                <span className="p-inputgroup-addon">
                                    <p>User Name</p>profileOptions
                                </span>
                                <InputText
                                    placeholder="User Name"
                                    name="username"
                                    value={profileDetails.username || ""}
                                    onChange={(e) => handleOnChange(e)}
                                    type="text"
                                // disabled
                                />
                            </div>
                        </div>
                        <div className="col-12 md:col-6">
                            <div className="p-inputgroup">
                                <span className="p-inputgroup-addon">
                                    <p>Role</p>
                                </span>
                                <Dropdown
                                    id="role"
                                    name="role"
                                    value={profileDetails.role}
                                    onChange={handleOnChange}
                                    options={profileOptions.role.choices}
                                    optionLabel="display_name"
                                    optionValue="value"
                                    filterBy="display_name"
                                    placeholder="Role"
                                    required
                                />
                            </div>
                        </div>
                        <div className="col-12 md:col-6">
                            <div className="p-inputgroup">
                                <span className="p-inputgroup-addon">
                                    <p>Language</p>
                                </span>
                                <InputText
                                    placeholder="Language"
                                    name="language"
                                    value={profileDetails.language || ""}
                                    onChange={(e) => handleOnChange(e)}
                                    type="text"
                                // disabled
                                />
                            </div>
                        </div>
                        <div className="col-12 md:col-6">
                            <div className="p-inputgroup">
                                <span className="p-inputgroup-addon">
                                    <p>Access Key</p>
                                </span>
                                <InputText
                                    placeholder="Access Key"
                                    name="accesskey"
                                    value={profileDetails.accesskey || ""}
                                    onChange={(e) => handleOnChange(e)}
                                    type="text"
                                // // disabled={disabled}
                                />
                            </div>
                        </div>
                        <div className="col-12 md:col-6">
                            <div className="p-inputgroup">
                                <span className="p-inputgroup-addon">
                                    <p>Is Admin</p>
                                </span>
                                <InputText
                                    placeholder="Is Admin"
                                    value={profileDetails.is_admin ? "Yes" : "No"}
                                    type="text"
                                // disabled
                                />
                            </div>
                        </div>
                        <div className="col-12 md:col-6">
                            <div className="p-inputgroup">
                                <span className="p-inputgroup-addon">
                                    <p>Primary Group</p>
                                </span>
                                <Dropdown
                                    id="primarygroup"
                                    name="primarygroup"
                                    value={profileDetails.primarygroup}
                                    onChange={handleOnChange}
                                    options={profileOptions.primarygroup.choices}
                                    optionLabel="display_name"
                                    optionValue="value"
                                    filterBy="display_name"
                                    placeholder="Primary Group"
                                    required
                                />
                            </div>
                        </div>
                        <div className="col-12 md:col-6">
                            <div className="p-inputgroup">
                                <span className="p-inputgroup-addon">
                                    <p>Reports To</p>
                                </span>
                                <Dropdown
                                    id="reports_to"
                                    name="reports_to"
                                    value={profileDetails.reports_to}
                                    onChange={handleOnChange}
                                    options={profileOptions.reports_to.choices}
                                    optionLabel="display_name"
                                    optionValue="value"
                                    filterBy="display_name"
                                    placeholder="Reports To"
                                    required
                                />
                            </div>
                        </div>
                        <div className="col-12 md:col-6">
                            <div className="p-inputgroup">
                                <span className="p-inputgroup-addon">
                                    <p>Work Zone</p>
                                </span>
                                <Dropdown
                                    id="Work Zone"
                                    name="work_zone"
                                    value={profileDetails.work_zone}
                                    onChange={handleOnChange}
                                    options={profileOptions.work_zone.choices}
                                    optionLabel="display_name"
                                    optionValue="value"
                                    filterBy="display_name"
                                    placeholder="Work Zone"
                                    required
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <h5>Employee Information</h5>
            <hr></hr>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Title </p>
                        </span>
                        <InputText
                            placeholder="Title"
                            name="title"
                            value={profileDetails.title || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>First Name</p>
                        </span>
                        <InputText
                            placeholder="First name"
                            name="first_name"
                            value={profileDetails.first_name || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Last Name</p>
                        </span>
                        <InputText
                            placeholder="Last Name"
                            name="last_name"
                            value={profileDetails.last_name || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Department</p>
                        </span>
                        <InputText
                            placeholder="Department"
                            name="department"
                            value={profileDetails.department || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Primary Email</p>
                        </span>
                        <InputText
                            placeholder="Primary Email"
                            name="email"
                            value={profileDetails.email || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled
                        />
                    </div>
                </div>

                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Secondary Mail</p>
                        </span>
                        <InputText
                            placeholder="Seconary Email"
                            name="secondary_email_id"
                            value={profileDetails.secondary_email_id || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Other Mail</p>
                        </span>
                        <InputText
                            placeholder="Other Email"
                            name="other_email_id"
                            value={profileDetails.other_email_id || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Office Phone</p>
                        </span>
                        <InputText
                            placeholder="Office Phone"
                            name="office_phone"
                            value={profileDetails.office_phone || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Home Phone</p>
                        </span>
                        <InputText
                            placeholder="Office Phone"
                            name="office_phone"
                            value={profileDetails.home_phone || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Mobile Phone</p>
                        </span>
                        <InputText
                            placeholder="Mobile Phone"
                            name="mobile_phone"
                            value={profileDetails.mobile_phone || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Secondary Phone</p>
                        </span>
                        <InputText
                            placeholder="Home Phone"
                            name="secondary_phone"
                            value={profileDetails.secondary_phone || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Fax</p>
                        </span>
                        <InputText
                            placeholder="Fax"
                            name="fax"
                            value={profileDetails.fax || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Employee Type </p>
                        </span>
                        <Dropdown
                            id="employee_type"
                            name="employee_type"
                            value={profileDetails.employee_type}
                            onChange={handleOnChange}
                            options={profileOptions.employee_type.choices}
                            optionLabel="display_name"
                            optionValue="value"
                            filterBy="display_name"
                            placeholder="Employee Type"
                            required
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Employee ID</p>
                        </span>
                        <InputText
                            placeholder="Employee ID"
                            name="employee_id"
                            value={profileDetails.employee_id || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Secondary Email</p>
                        </span>
                        <InputText
                            placeholder="Secondary Email"
                            name="secondary_email_id"
                            value={profileDetails.secondary_email_id || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Other Email </p>
                        </span>
                        <InputText
                            placeholder="Other Email"
                            name="other_email_id"
                            value={profileDetails.other_email_id || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Home Phone</p>
                        </span>
                        <InputText
                            placeholder="Home Phone"
                            name="home_phone"
                            value={profileDetails.home_phone || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Office Phone</p>
                        </span>
                        <InputText
                            placeholder="Office Phone"
                            name="office_phone"
                            value={profileDetails.office_phone || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Mobile Phone </p>
                        </span>
                        <InputText
                            placeholder="Mobile"
                            name="mobile_phone"
                            value={profileDetails.mobile_phone || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Secondary Phone</p>
                        </span>
                        <InputText
                            placeholder="Secondary Phone"
                            name="secondary_phone"
                            value={profileDetails.secondary_phone || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Groups</p>
                        </span>
                        <Dropdown
                            id="groups"
                            name="groups"
                            value={profileDetails.groups}
                            onChange={handleOnChange}
                            options={profileOptions.groups.choices}
                            optionLabel="display_name"
                            optionValue="value"
                            filterBy="display_name"
                            placeholder="Groups"
                            required
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Date of Joining </p>
                        </span>
                        <InputText
                            placeholder="Date of Joining"
                            name="date_of_joining"
                            value={profileDetails.date_of_joining || ""}
                            onChange={(e) => handleOnChange(e)}
                            type="date"
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Date of Confirmation</p>
                        </span>
                        <InputText
                            placeholder="Date of Confirmation"
                            name="date_of_confirmation"
                            value={profileDetails.date_of_confirmation || ""}
                            onChange={(e) => handleOnChange(e)}
                            type="date"
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Designation</p>
                        </span>
                        <InputText
                            placeholder="Designation"
                            name="designation"
                            value={profileDetails.designation || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Employee Grade </p>
                        </span>
                        <InputText
                            placeholder="Employee Grade"
                            name="employee_grade"
                            value={profileDetails.employee_grade || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Employee Email</p>
                        </span>
                        <InputText
                            placeholder="Employee Email"
                            name="employee_email"
                            value={profileDetails.employee_email || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Personal Email</p>
                        </span>
                        <InputText
                            placeholder="Employee Personal Email"
                            name="employee_personal_email"
                            value={profileDetails.employee_personal_email || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Employee Linkdin ID </p>
                        </span>
                        <InputText
                            placeholder="Employee Linkdin ID"
                            name="employee_linkedin_id"
                            value={profileDetails.employee_linkedin_id || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Gender</p>
                        </span>
                        <Dropdown
                            id="sex"
                            name="sex"
                            value={profileDetails.sex}
                            onChange={handleOnChange}
                            options={profileOptions.sex.choices}
                            optionLabel="display_name"
                            optionValue="value"
                            filterBy="display_name"
                            placeholder="Gender"
                            required
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Date of Birth</p>
                        </span>
                        <InputText
                            placeholder="Date of Birth"
                            name="date_of_birth"
                            value={profileDetails.date_of_birth || ""}
                            onChange={(e) => handleOnChange(e)}
                            type="date"
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Passport Number </p>
                        </span>
                        <InputText
                            placeholder="Passport Number"
                            name="passport_number"
                            value={profileDetails.passport_number || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Passport Validity</p>
                        </span>
                        <InputText
                            placeholder="Passport Validity"
                            name="passport_validity"
                            value={profileDetails.passport_validity || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Valid Visa</p>
                        </span>
                        <InputText
                            placeholder="Valid Visa"
                            name="valid_VISA"
                            value={profileDetails.valid_VISA || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> PAN Number </p>
                        </span>
                        <InputText
                            placeholder="Pan Number"
                            name="pan_number"
                            value={profileDetails.pan_number || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>UAN Number</p>
                        </span>
                        <InputText
                            placeholder="UAN Number"
                            name="uan_number"
                            value={profileDetails.uan_number || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Adhar Number</p>
                        </span>
                        <InputText
                            placeholder="Adhar Number"
                            name="aadhar_number"
                            value={profileDetails.aadhar_number || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Marital Status </p>
                        </span>
                        <Dropdown
                            id="material_status"
                            name="material_status"
                            value={profileDetails.material_status}
                            onChange={handleOnChange}
                            options={profileOptions.material_status.choices}
                            optionLabel="display_name"
                            optionValue="value"
                            filterBy="display_name"
                            placeholder="Marital Status"
                            required
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Bank Account Number</p>
                        </span>
                        <InputText
                            placeholder="Bank Account Number"
                            name="bank_account_number"
                            value={profileDetails.bank_account_number || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Bank Branch & address</p>
                        </span>
                        <InputText
                            placeholder="Bank Branch & Address"
                            name="bank_branch_and_address"
                            value={profileDetails.bank_branch_and_address || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Blood Group </p>
                        </span>
                        <InputText
                            placeholder="Blood Group"
                            name="blood_group"
                            value={profileDetails.blood_group || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Employee PF</p>
                        </span>
                        <InputText
                            placeholder="Employee PF"
                            name="employee_pf"
                            value={profileDetails.employee_pf || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div> <hr></hr>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Employee ESI</p>
                        </span>
                        <InputText
                            placeholder="Employee ESI"
                            name="employee_esi"
                            value={profileDetails.employee_esi || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            {/* <Box sx={{ flexGrow: 1 }}>
                <Grid columns={16}>
                    <Grid item xs={8}>
                        <FormControlLabel
                            style={{

                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200,
                            }}
                            control={<Checkbox
                                defaultUnChecked
                                value={profileDetails.is_admin}
                                onChange={(e) => handleOnChange(e)} />} label="Is Admin" />
                        <FormControlLabel
                            style={{

                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200,
                            }}
                            control={<Checkbox
                                defaultChecked
                                value={profileDetails.is_active}
                                onChange={(e) => handleOnChange(e)} />} label="Is Active" />
                        <FormControlLabel
                            style={{

                                marginLeft: 100,
                                marginTop: 10,
                                paddingRight: 200,
                            }}
                            control={<Checkbox
                                defaultUnChecked
                                value={profileDetails.is_staff}
                                onChange={(e) => handleOnChange(e)} />} label="Is Staff" />
                    </Grid>
                </Grid>
            </Box> */}
            {/* ############################## */}
            <h5 style={{ paddingTop: "40px" }}>Family Information</h5>
            <hr></hr>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Father Name </p>
                        </span>
                        <InputText
                            placeholder="Father Name"
                            name="fathers_name"
                            value={profileDetails.fathers_name || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Fathers DOB</p>
                        </span>
                        <InputText
                            placeholder="Fathers DOB"
                            name="fathers_dob"
                            value={profileDetails.fathers_dob || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div> <hr></hr>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Mothers Name</p>
                        </span>
                        <InputText
                            placeholder="Mothers Name"
                            name="mothers_name"
                            value={profileDetails.mothers_name || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Mothers DOB</p>
                        </span>
                        <InputText
                            placeholder="Mothers DOB"
                            name="mothers_dob"
                            value={profileDetails.mothers_dob || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Nominee 01</p>
                        </span>
                        <InputText
                            placeholder="Name of the Nominee 01"
                            name="name_of_nominee_01"
                            value={profileDetails.name_of_nominee_01 || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Nominee 01 DOB</p>
                        </span>
                        <InputText
                            placeholder="Nominee 01 DOB"
                            name="nominee_01_dob"
                            value={profileDetails.nominee_01_dob || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Relationship</p>
                        </span>
                        <InputText
                            placeholder="Relationship of Nominee 01"
                            name="relationship_of_nominee_01"
                            value={profileDetails.relationship_of_nominee_01 || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Nominee 02</p>
                        </span>
                        <InputText
                            placeholder="Name of the Nominee 02"
                            name="name_of_nominee_02"
                            value={profileDetails.name_of_nominee_02 || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Nominee 02 DOB</p>
                        </span>
                        <InputText
                            placeholder="Relationship of Nominee 02"
                            name="nominee_02_dob"
                            value={profileDetails.nominee_02_dob || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Relationship </p>
                        </span>
                        <InputText
                            placeholder="Relationship of Nominee 02"
                            name="relationship_of_nominee_02"
                            value={profileDetails.relationship_of_nominee_02 || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Frinds & Relatives</p>
                        </span>
                        <InputText
                            placeholder="Friends & Relative Names & Numbers"
                            name="friends_relative_3_names_company_working_mobno"
                            value={profileDetails.friends_relative_3_names_company_working_mobno || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            {/* ############################## */}
            <h5 style={{ paddingTop: "40px" }}>User Address</h5>
            <hr></hr>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Present Address </p>
                        </span>
                        <InputText
                            placeholder="Present Address"
                            name="present_address"
                            value={profileDetails.present_address || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Permanent Address</p>
                        </span>
                        <InputText
                            placeholder="Permanent Address"
                            name="permanent_address"
                            value={profileDetails.permanent_address || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div> <hr></hr>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Contact Number</p>
                        </span>
                        <InputText
                            placeholder="Contact Number"
                            name="contact_number"
                            value={profileDetails.contact_number || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Street</p>
                        </span>
                        <InputText
                            placeholder="Street"
                            name="street"
                            value={profileDetails.street || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Region</p>
                        </span>
                        <InputText
                            placeholder="City"
                            name="region"
                            value={profileDetails.region || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>State</p>
                        </span>
                        <InputText
                            placeholder="State"
                            name="state"
                            value={profileDetails.state || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Country</p>
                        </span>
                        <InputText
                            placeholder="Country"
                            name="country"
                            value={profileDetails.country || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Postal Code</p>
                        </span>
                        <InputText
                            placeholder="Postal Code"
                            name="postal_code"
                            value={profileDetails.postal_code || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            {/* ############################## */}
            <h5 style={{ paddingTop: "40px" }}>Emmergency Contact Details</h5>
            <hr></hr>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Emmergency Contact Number 01 </p>
                        </span>
                        <InputText
                            placeholder="Emmergency Contact Number 01"
                            name="emmergency_contact_number_01"
                            value={profileDetails.emmergency_contact_number_01 || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Emmergency Contact 01 Name</p>
                        </span>
                        <InputText
                            placeholder="Emmergency Contact 01 Name"
                            name="emmergency_contact_number_01_name"
                            value={profileDetails.emmergency_contact_number_01_name || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div> <hr></hr>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Emmergency Contact 01 Relation</p>
                        </span>
                        <InputText
                            placeholder="Emmergency Contact 01 Relation"
                            name="emmergency_contact_number_01_relation"
                            value={profileDetails.emmergency_contact_number_01_relation || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Emmergency Contact Number 01</p>
                        </span>
                        <InputText
                            placeholder="Emmergency Contact Number 01"
                            name="emmergency_contact_number_02"
                            value={profileDetails.emmergency_contact_number_02 || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Emmergency Contact 02 Name</p>
                        </span>
                        <InputText
                            placeholder="Emmergency Contact 02 Name"
                            name="emmergency_contact_number_02_name"
                            value={profileDetails.emmergency_contact_number_02_name || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Emmergency Contact 02 Relation</p>
                        </span>
                        <InputText
                            placeholder="Emmergency Contact 02 Relation"
                            name="emmergency_contact_number_02_relation"
                            value={profileDetails.emmergency_contact_number_02_relation || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            {/* ############################## */}
            <h5 style={{ paddingTop: "40px" }}>Professional Information</h5>
            <hr></hr>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p> Total Years of Experiance </p>
                        </span>
                        <InputText
                            placeholder="Total Years of Experiance"
                            name="total_year_of_experiance"
                            value={profileDetails.total_year_of_experiance || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Relevant Domain Experience</p>
                        </span>
                        <InputText
                            placeholder="Relevant Domain Experience"
                            name="relevant_domine_experiance"
                            value={profileDetails.relevant_domine_experiance || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div> <hr></hr>
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Professional Qualification</p>
                        </span>
                        <InputText
                            placeholder="Professional Qualification"
                            name="professional_quelification"
                            value={profileDetails.professional_quelification || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <div className="grid p-fluid">
                <div className="col-12 md:col-4">
                    <div className="p-inputgroup">
                        <span className="p-inputgroup-addon">
                            <p>Present Work Experience</p>
                        </span>
                        <InputText
                            placeholder="Present Work Experience"
                            name="present_work_experiance"
                            value={profileDetails.present_work_experiance || ""}
                            onChange={(e) => handleOnChange(e)}
                        // disabled={disabled}
                        />
                    </div>
                </div>
            </div>
            <hr></hr>
            <div className="wrapper">
                <Button
                    className="flex justify-content-center mr-10"
                    onClick={handleOnClick}
                    label="Save"
                    icon="pi pi-check"
                    type="submit"
                />
            </div>
        </div>
    );

    // return (
    //     <>
    //         <Grid
    //             container
    //             direction="row"
    //             justifyContent="center"
    //             alignItems="center"
    //         >
    //             <Chip
    //                 label="Edit User"
    //                 variant="outlined"
    //                 style={{
    //                     backgroundColor: "#20ad96",
    //                     color: "white",
    //                     width: "340px",
    //                     fontSize: "20px",
    //                     fontWeight: "600",
    //                 }}
    //             />
    //         </Grid>
    //         <h3>Employee Information</h3>

    //         <div className="grid nested-grid">
    //             <div className="col-12 md:col-2">
    //                 <Avatar alt="Profile Avatar" src={profileDetails?.avatar} />
    //                 {/* {disabled ? (

    //                 ) : ( */}
    //                 {/* <Edit
    //           src={imgData.imgPreviewUrl}
    //           onImageUpload={photoUpload}
    //           // disabled={disabled}
    //           uploaded={imgData.imgPreviewUrl ? true : false}
    //         /> */}

    //             </div>
    //         </div>
    //         {/* <Grid container columns={{ xs: 4, sm: 8, md: 12 }}> */}
    //         {/* <Grid item xs={4} > */}
    //         <TextField
    //             id="outlined-basic"
    //             label="User Name"
    //             variant="outlined"
    //             style={{ margin: "10px", padding: "5px", width: "30%" }}
    //             name='username'
    //             value={profileDetails?.username}
    //             onChange={handleOnChange}
    //             required
    //         // autoFocus={true}
    //         // fullWidth
    //         />
    //         {/* </Grid> */}
    //         {/* <Grid item xs={4}> */}
    //         <TextField
    //             style={{ margin: "10px", padding: "5px", width: "30%" }}
    //             id="outlined-basic"
    //             variant="outlined"
    //             label="Email"
    //             name="email"
    //             value={profileDetails?.email}
    //             onChange={handleOnChange}
    //             required
    //         // fullWidth
    //         />
    //         {/* </Grid> */}
    //         {/* <Grid item xs={4}> */}
    //         <TextField
    //             style={{ margin: "10px", padding: "5px", width: "30%" }}
    //             label="Employee ID"
    //             name="employee_id"
    //             value={profileDetails?.employee_id}
    //             onChange={handleOnChange}
    //             required
    //         />
    //         {/* </Grid> */}
    //         {/* </Grid> */}
    //     </>
    // )
}

export default EditUser;