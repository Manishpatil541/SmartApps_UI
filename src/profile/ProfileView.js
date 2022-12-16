import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { useCallback, useContext, useEffect, useState } from "react";
import { connect } from "react-redux";

import "./profile.scss";
import ProfileService from "./service";
import { ToastContext } from "../providers/ToastProvider";
import Avatar, { Edit } from "./Avatar";
import { Menubar } from "primereact/menubar";
import { Link } from "react-router-dom";
import logo from "../assets/smartenovations.png";
const profileService = new ProfileService();

const ProfileDetail = ({ user }) => {
  const [profileDetail, setProfileDetail] = useState({});
  console.log(profileDetail)

  const [imgData, setImgData] = useState({
    imgPreviewUrl: null,
  });
  const [editedProfile, setEditedProfile] = useState({});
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
  });
  const [disabled, setDisabled] = useState(true);

  console.log(profileDetail)

  const toast = useContext(ToastContext);

  const getProfile = useCallback(() => {
    if (user) {
      profileService
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  const getOptions = () => {
    profileService
      .getProfileOptions()
      .then((data) => {
        setProfileOptions(data);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    getProfile();
    getOptions();
  }, []);

  const handleOnChange = (e) => {
    setEditedProfile({
      ...editedProfile,
      [e.target.name]: e.target.value,
    });
    setProfileDetail({
      ...profileDetail,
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

    profileService
      .patchProfileDetail(user, form_data)
      .then((_) => {
        toast.showSuccess("saved");
      })
      .catch((err) => console.error(err))
      .finally(() => {
        setDisabled(true);
        getProfile();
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

<<<<<<< HEAD
  return (
    <div className="header">
      <div className="row">
        <h5 className="col mb-4">
          <strong> Profile Information</strong>
        </h5>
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
      <h5>User Information</h5>

      <div className="grid nested-grid">
        <div className="col-12 md:col-2">
          {disabled ? (
            <Avatar alt="Profile Avatar" src={profileDetail.avatar} />
          ) : (
            <Edit
              src={imgData.imgPreviewUrl}
              onImageUpload={photoUpload}
              disabled={disabled}
              uploaded={imgData.imgPreviewUrl ? true : false}
            />
          )}
        </div>
        <div className="col-10">
          <div className="grid p-fluid">
            <div className="col-12 md:col-6">
              <div className="p-inputgroup">
                <span className="p-inputgroup-addon">
                  <p>User Name</p>
                </span>
                <InputText
                  placeholder="User Name"
                  name="username"
                  value={profileDetail.username || ""}
                  onChange={(e) => handleOnChange(e)}
                  type="text"
                  disabled
                />
              </div>
            </div>
            <div className="col-12 md:col-6">
              <div className="p-inputgroup">
                <span className="p-inputgroup-addon">
                  <p>Role</p>
                </span>
                <Dropdown
                  value={profileDetail.role}
                  options={profileOptions.role.choices}
                  disabled
                  name="role"
                  onChange={(e) => handleOnChange(e)}
                  optionLabel="display_name"
                  optionValue="value"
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
                  value={profileDetail.language || ""}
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
                  value={profileDetail.accesskey || ""}
                  onChange={(e) => handleOnChange(e)}
                  type="text"
                  disabled={disabled}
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
                  value={profileDetail.is_admin ? "Yes" : "No"}
                  type="text"
                  disabled
                />
              </div>
            </div>
            <div className="col-12 md:col-6">
              <div className="p-inputgroup">
                <span className="p-inputgroup-addon">
                  <p>Primary Group</p>
                </span>
                <Dropdown
                  value={profileDetail?.primarygroup}
                  options={profileOptions.primarygroup.choices}
                  name="primarygroup"
                  onChange={(e) => handleOnChange(e)}
                  disabled
                  optionLabel="display_name"
                  optionValue="value"
                />
              </div>
            </div>
            <div className="col-12 md:col-6">
              <div className="p-inputgroup">
                <span className="p-inputgroup-addon">
                  <p>Reports To</p>
                </span>
                <InputText
                  placeholder="Reports To"
                  name="reports_to"
                  value={profileDetail.reports_to_email || ""}
                  onChange={(e) => handleOnChange(e)}
                  type="text"
                  disabled
                />
              </div>
            </div>
            <div className="col-12 md:col-6">
              <div className="p-inputgroup">
                <span className="p-inputgroup-addon">
                  <p>Work Zone</p>
                </span>
                <InputText
                  placeholder="Work Zone"
                  name="work_zone"
                  value={profileDetail.work_zone || ""}
                  onChange={(e) => handleOnChange(e)}
                  type="text"
                  disabled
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
              value={profileDetail.title || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.first_name || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.last_name || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.department || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.email || ""}
              onChange={(e) => handleOnChange(e)}
              disabled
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
              value={profileDetail.secondary_email_id || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.other_email_id || ""}
              onChange={(e) => handleOnChange(e)}
            disabled={disabled}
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
              value={profileDetail.office_phone || ""}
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
              value={profileDetail.home_phone || ""}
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
              value={profileDetail.mobile_phone || ""}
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
              value={profileDetail.secondary_phone || ""}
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
              value={profileDetail.fax || ""}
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
            <InputText
              placeholder="Employee Type"
              name="employee_type"
              value={profileDetail.employee_type || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.employee_id || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
            />
          </div>
        </div>
        <div className="col-12 md:col-4">
          <div className="p-inputgroup">
            <span className="p-inputgroup-addon">
              <p>Groups</p>
            </span>
            <InputText
              placeholder="Groups"
              name="group"
              value={profileDetail.group}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.date_of_joining || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.date_of_confirmation || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.designation || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.employee_grade || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.employee_email || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.employee_personal_email || ""}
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
              value={profileDetail.employee_linkedin_id || ""}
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
            <InputText
              placeholder="Gender"
              name="sex"
              value={profileDetail.sex || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.date_of_birth || ""}
              onChange={(e) => handleOnChange(e)}
              disabled={disabled}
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
              value={profileDetail.passport_number || ""}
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
              value={profileDetail.passport_validity || ""}
              onChange={(e) => handleOnChange(e)}
              type="date"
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
              value={profileDetail.valid_VISA || ""}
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
              value={profileDetail.pan_number || ""}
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
              value={profileDetail.uan_number || ""}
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
              value={profileDetail.aadhar_number || ""}
              onChange={(e) => handleOnChange(e)}
            disabled={disabled}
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
            <InputText
              placeholder="Marital Status"
              name="material_status"
              value={profileDetail.material_status || ""}
              onChange={(e) => handleOnChange(e)}
              // disabled={disabled}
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
              value={profileDetail.bank_account_number || ""}
              onChange={(e) => handleOnChange(e)}
            disabled={disabled}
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
              value={profileDetail.bank_branch_and_address || ""}
              onChange={(e) => handleOnChange(e)}
            disabled={disabled}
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
              value={profileDetail.blood_group || ""}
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
              value={profileDetail.employee_pf || ""}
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
              value={profileDetail.employee_esi || ""}
              onChange={(e) => handleOnChange(e)}
            // disabled={disabled}
            />
          </div>
        </div>
      </div>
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
              value={profileDetail.fathers_name || ""}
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
              value={profileDetail.fathers_dob || ""}
              onChange={(e) => handleOnChange(e)}
              type="date"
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
              value={profileDetail.mothers_name || ""}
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
              value={profileDetail.mothers_dob || ""}
              onChange={(e) => handleOnChange(e)}
              type="date"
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
              value={profileDetail.name_of_nominee_01 || ""}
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
              value={profileDetail.nominee_01_dob || ""}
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
              value={profileDetail.relationship_of_nominee_01 || ""}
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
              value={profileDetail.name_of_nominee_02 || ""}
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
              value={profileDetail.nominee_02_dob || ""}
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
              value={profileDetail.relationship_of_nominee_02 || ""}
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
              value={profileDetail.friends_relative_3_names_company_working_mobno || ""}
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
              value={profileDetail.present_address || ""}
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
              value={profileDetail.permanent_address || ""}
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
              value={profileDetail.contact_number || ""}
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
              value={profileDetail.street || ""}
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
              value={profileDetail.region || ""}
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
              value={profileDetail.state || ""}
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
              value={profileDetail.country || ""}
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
              value={profileDetail.postal_code || ""}
              onChange={(e) => handleOnChange(e)}
            // disabled={disabled}
            />
          </div>
        </div>
      </div>
      {/* ############################## */}
      <h5 style={{ paddingTop: "40px" }}>Emergency Contact Details</h5>
      <hr></hr>
      <div className="grid p-fluid">
        <div className="col-12 md:col-4">
          <div className="p-inputgroup">
            <span className="p-inputgroup-addon">
              <p> Emergency Contact Number 01 </p>
            </span>
            <InputText
              placeholder="Emergency Contact Number 01"
              name="emmergency_contact_number_01"
              value={profileDetail.emmergency_contact_number_01 || ""}
              onChange={(e) => handleOnChange(e)}
            // disabled={disabled}
            />
          </div>
        </div>
        <div className="col-12 md:col-4">
          <div className="p-inputgroup">
            <span className="p-inputgroup-addon">
              <p>Emergency Contact 01 Name</p>
            </span>
            <InputText
              placeholder="Emergency Contact 01 Name"
              name="emmergency_contact_number_01_name"
              value={profileDetail.emmergency_contact_number_01_name || ""}
              onChange={(e) => handleOnChange(e)}
            // disabled={disabled}
            />
          </div>
        </div> <hr></hr>
        <div className="col-12 md:col-4">
          <div className="p-inputgroup">
            <span className="p-inputgroup-addon">
              <p>Emergency Contact 01 Relation</p>
            </span>
            <InputText
              placeholder="Emergency Contact 01 Relation"
              name="emmergency_contact_number_01_relation"
              value={profileDetail.emmergency_contact_number_01_relation || ""}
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
              <p>Emergency Contact Number 01</p>
            </span>
            <InputText
              placeholder="Emergency Contact Number 01"
              name="emmergency_contact_number_02"
              value={profileDetail.emmergency_contact_number_02 || ""}
              onChange={(e) => handleOnChange(e)}
            // disabled={disabled}
            />
          </div>
        </div>
        <div className="col-12 md:col-4">
          <div className="p-inputgroup">
            <span className="p-inputgroup-addon">
              <p>Emergency Contact 02 Name</p>
            </span>
            <InputText
              placeholder="Emergency Contact 02 Name"
              name="emmergency_contact_number_02_name"
              value={profileDetail.emmergency_contact_number_02_name || ""}
              onChange={(e) => handleOnChange(e)}
            // disabled={disabled}
            />
          </div>
        </div>
        <div className="col-12 md:col-4">
          <div className="p-inputgroup">
            <span className="p-inputgroup-addon">
              <p>Emergency Contact 02 Relation</p>
            </span>
            <InputText
              placeholder="Emergency Contact 02 Relation"
              name="emmergency_contact_number_02_relation"
              value={profileDetail.emmergency_contact_number_02_relation || ""}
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
              value={profileDetail.total_year_of_experiance || ""}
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
              value={profileDetail.relevant_domine_experiance || ""}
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
              value={profileDetail.professional_quelification || ""}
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
              value={profileDetail.present_work_experiance || ""}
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
=======
  const start = (
    <div>
      <img
        alt="logo"
        src={logo}
        height="40"
        id="header-logo"
        className="mr-2"
      ></img>
      <Link className="nav-bar-link" to="/">
        Home Page
      </Link>
>>>>>>> 2efabbc5f88a47e0d567578946f9482d34dada4f
    </div>
  );
  return (
    <>
      <Menubar style={{ padding: "20px" }} start={start} />
      <div className="header">
        <div className="row">
          <h5 className="col mb-4">
            <strong style={{color:"black"}}> Profile Information</strong>
          </h5>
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
        <h5>User Information</h5>

        <div className="grid nested-grid">
          <div className="col-12 md:col-2">
            {disabled ? (
              <Avatar alt="Profile Avatar" src={profileDetail.avatar} />
            ) : (
              <Edit
                src={imgData.imgPreviewUrl}
                onImageUpload={photoUpload}
                disabled={disabled}
                uploaded={imgData.imgPreviewUrl ? true : false}
              />
            )}
          </div>
          <div className="col-10">
            <div className="grid p-fluid">
              <div className="col-12 md:col-6">
                <div className="p-inputgroup">
                  <span className="p-inputgroup-addon">
                    <p>User Name</p>
                  </span>
                  <InputText
                    placeholder="User Name"
                    name="username"
                    value={profileDetail.username || ""}
                    onChange={(e) => handleOnChange(e)}
                    type="text"
                    disabled
                  />
                </div>
              </div>
              <div className="col-12 md:col-6">
                <div className="p-inputgroup">
                  <span className="p-inputgroup-addon">
                    <p>Role</p>
                  </span>
                  <Dropdown
                    value={profileDetail.role}
                    options={profileOptions.role.choices}
                    disabled
                    name="role"
                    onChange={(e) => handleOnChange(e)}
                    optionLabel="display_name"
                    optionValue="value"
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
                    value={profileDetail.language || ""}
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
                    value={profileDetail.accesskey || ""}
                    onChange={(e) => handleOnChange(e)}
                    type="text"
                    disabled={disabled}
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
                    value={profileDetail.is_admin ? "Yes" : "No"}
                    type="text"
                    disabled
                  />
                </div>
              </div>
              <div className="col-12 md:col-6">
                <div className="p-inputgroup">
                  <span className="p-inputgroup-addon">
                    <p>Primary Group</p>
                  </span>
                  <Dropdown
                    value={profileDetail?.primarygroup}
                    options={profileOptions.primarygroup.choices}
                    name="primarygroup"
                    onChange={(e) => handleOnChange(e)}
                    disabled
                    optionLabel="display_name"
                    optionValue="value"
                  />
                </div>
              </div>
              <div className="col-12 md:col-6">
                <div className="p-inputgroup">
                  <span className="p-inputgroup-addon">
                    <p>Reports To</p>
                  </span>
                  <InputText
                    placeholder="Reports To"
                    name="reports_to"
                    value={profileDetail.reports_to_email || ""}
                    onChange={(e) => handleOnChange(e)}
                    type="text"
                    disabled
                  />
                </div>
              </div>
              <div className="col-12 md:col-6">
                <div className="p-inputgroup">
                  <span className="p-inputgroup-addon">
                    <p>Work Zone</p>
                  </span>
                  <InputText
                    placeholder="Work Zone"
                    name="work_zone"
                    value={profileDetail.work_zone || ""}
                    onChange={(e) => handleOnChange(e)}
                    type="text"
                    disabled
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
                value={profileDetail.title || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.first_name || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.last_name || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.department || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.email || ""}
                onChange={(e) => handleOnChange(e)}
                disabled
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
                value={profileDetail.secondary_email_id || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.other_email_id || ""}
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
                value={profileDetail.office_phone || ""}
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
                name="office_phone"
                value={profileDetail.home_phone || ""}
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
                value={profileDetail.mobile_phone || ""}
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
                value={profileDetail.secondary_phone || ""}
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
                value={profileDetail.fax || ""}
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
              <InputText
                placeholder="Employee Type"
                name="employee_type"
                value={profileDetail.employee_type || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.employee_id || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
              />
            </div>
          </div>
          <div className="col-12 md:col-4">
            <div className="p-inputgroup">
              <span className="p-inputgroup-addon">
                <p>Groups</p>
              </span>
              <InputText
                placeholder="Groups"
                name="group"
                value={profileDetail.group}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.date_of_joining || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.date_of_confirmation || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.designation || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.employee_grade || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.employee_email || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.employee_personal_email || ""}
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
                value={profileDetail.employee_linkedin_id || ""}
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
              <InputText
                placeholder="Gender"
                name="sex"
                value={profileDetail.sex || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.date_of_birth || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.passport_number || ""}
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
                value={profileDetail.passport_validity || ""}
                onChange={(e) => handleOnChange(e)}
                type="date"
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
                value={profileDetail.valid_VISA || ""}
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
                value={profileDetail.pan_number || ""}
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
                value={profileDetail.uan_number || ""}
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
                value={profileDetail.aadhar_number || ""}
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
              <InputText
                placeholder="Marital Status"
                name="material_status"
                value={profileDetail.material_status || ""}
                onChange={(e) => handleOnChange(e)}
                disabled={disabled}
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
                value={profileDetail.bank_account_number || ""}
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
                value={profileDetail.bank_branch_and_address || ""}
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
                value={profileDetail.blood_group || ""}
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
                value={profileDetail.employee_pf || ""}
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
                value={profileDetail.employee_esi || ""}
                onChange={(e) => handleOnChange(e)}
              // disabled={disabled}
              />
            </div>
          </div>
        </div>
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
                value={profileDetail.fathers_name || ""}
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
                value={profileDetail.fathers_dob || ""}
                onChange={(e) => handleOnChange(e)}
                type="date"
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
                value={profileDetail.mothers_name || ""}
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
                value={profileDetail.mothers_dob || ""}
                onChange={(e) => handleOnChange(e)}
                type="date"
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
                value={profileDetail.name_of_nominee_01 || ""}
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
                value={profileDetail.nominee_01_dob || ""}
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
                value={profileDetail.relationship_of_nominee_01 || ""}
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
                value={profileDetail.name_of_nominee_02 || ""}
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
                value={profileDetail.nominee_02_dob || ""}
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
                value={profileDetail.relationship_of_nominee_02 || ""}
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
                value={profileDetail.friends_relative_3_names_company_working_mobno || ""}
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
                value={profileDetail.present_address || ""}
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
                value={profileDetail.permanent_address || ""}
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
                value={profileDetail.contact_number || ""}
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
                value={profileDetail.street || ""}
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
                value={profileDetail.region || ""}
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
                value={profileDetail.state || ""}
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
                value={profileDetail.country || ""}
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
                value={profileDetail.postal_code || ""}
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
                value={profileDetail.emmergency_contact_number_01 || ""}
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
                value={profileDetail.emmergency_contact_number_01_name || ""}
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
                value={profileDetail.emmergency_contact_number_01_relation || ""}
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
                value={profileDetail.emmergency_contact_number_02 || ""}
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
                value={profileDetail.emmergency_contact_number_02_name || ""}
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
                value={profileDetail.emmergency_contact_number_02_relation || ""}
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
                value={profileDetail.total_year_of_experiance || ""}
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
                value={profileDetail.relevant_domine_experiance || ""}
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
                value={profileDetail.professional_quelification || ""}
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
                value={profileDetail.present_work_experiance || ""}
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
    </>);
};

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(ProfileDetail);
