// import { InputText } from "primereact/inputtext";
// import { Button } from "primereact/button";
// import { Dropdown } from "primereact/dropdown";
// import { useCallback, useContext, useEffect, useState } from "react";
// import { connect } from "react-redux";

// import "./profile.scss";
// import ProfileService from "./service";
// import { ToastContext } from "../../providers/ToastProvider";
// import Avatar, { Edit } from "./Avatar";

 
// const profileService = new ProfileService();

// const ProfileDetail = ({ user }) => {
//   const [profileDetail, setProfileDetail] = useState({});
//  console.log(profileDetail)

//   const [imgData, setImgData] = useState({
//     imgPreviewUrl: null,
//   });
//   const [editedProfile, setEditedProfile] = useState({});
//   const [profileOptions, setProfileOptions] = useState([]);
//   const [disabled, setDisabled] = useState(true);
   
//   const toast = useContext(ToastContext);

//   const getProfile = useCallback(() => {
//     if (user) {
//       profileService
//         .getProfileDetails(user)
//         .then((response) => setProfileDetail(response))
//         .catch((err) => console.error(err));
//     }
//   }, [user]);

//   const getOptions = () => {
//     profileService
//       .getProfileOptions()
//       .then((res) => {
//         setProfileOptions({
//           role: res.role.choices,
//           primarygroup: res.primarygroup.choices,
//         });
//       })
//       .catch((err) => console.error(err));
//   };

//   useEffect(() => {
//     getProfile();
//     getOptions();
//   }, [getProfile]);

//   const handleOnChange = (e) => {
//     setEditedProfile({
//       ...editedProfile,
//       [e.target.name]: e.target.value,
//     });
//     setProfileDetail({
//       ...profileDetail,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleOnClick = () => {
//     let form_data = new FormData();

//     if (editedProfile.avatar) {
//       form_data.append(
//         "avatar",
//         editedProfile.avatar,
//         editedProfile.avatar.name
//       );

//       // delete avatar in editedProfile to avoid duplication in next step
//       delete editedProfile.avatar;
//     }

//     Object.entries(editedProfile).forEach(([k, v]) => {
//       // iterate through edited details to add in form data
//       form_data.append(k, v);
//     });

//     profileService
//       .patchProfileDetail(user, form_data)
//       .then((_) => {
//         toast.showSuccess("saved");
//       })
//       .catch((err) => console.error(err))
//       .finally(() => {
//         setDisabled(true);
//         getProfile();
//       });
//   };

//   const photoUpload = (e) => {
//     e.preventDefault();
//     const reader = new FileReader();
//     const file = e.target.files[0];
//     reader.onloadend = () => {
//       setEditedProfile({
//         avatar: file,
//       });
//       setImgData({
//         imgPreviewUrl: reader.result,
//       });
//     };

//     reader.readAsDataURL(file);
//   };

//   return (
//     <div className="header">
//       <div className="row">
//         <h5 className="col mb-4">
//           <strong> Profile Information</strong>
//         </h5>
//         <div className="col">
//           <button
//             className={disabled ? "btn btn-primary" : "btn btn-success"}
//             onClick={() => setDisabled(!disabled)}
//           >
//             <span>
//               <i className="pi pi-user-edit" />
//             </span>{" "}
//             Edit
//           </button>
//         </div>
//       </div>
//       <h5>User Information</h5>
//       <div className="grid nested-grid">
//         <div className="col-12 md:col-2">
//           {disabled ? (
//             <Avatar alt="Profile Avatar" src={profileDetail.avatar} />
//           ) : (
//             <Edit
//               src={imgData.imgPreviewUrl}
//               onImageUpload={photoUpload}
//               disabled={disabled}
//               uploaded={imgData.imgPreviewUrl ? true : false}
//             />
//           )}
//         </div>
//         <div className="col-10">
//           <div className="grid p-fluid">
//             <div className="col-12 md:col-6">
//               <div className="p-inputgroup">
//                 <span className="p-inputgroup-addon">
//                   <p>User Name</p>
//                 </span>
//                 <InputText
//                   placeholder="User Name"
//                   name="username"
//                   value={profileDetail.username || ""}
//                   onChange={(e) => handleOnChange(e)}
//                   type="text"
//                   disabled
//                 />
//               </div>
//             </div>
//             <div className="col-12 md:col-6">
//               <div className="p-inputgroup">
//                 <span className="p-inputgroup-addon">
//                   <p>Role</p>
//                 </span>
//                 <Dropdown
//                   value={profileDetail.role}
//                   options={profileOptions.role}
//                   disabled
//                   name="role"
//                   onChange={(e) => handleOnChange(e)}
//                   optionLabel="display_name"
//                   optionValue="value"
//                 />
//               </div>
//             </div>
//             <div className="col-12 md:col-6">
//               <div className="p-inputgroup">
//                 <span className="p-inputgroup-addon">
//                   <p>Language</p>
//                 </span>
//                 <InputText
//                   placeholder="Language"
//                   name="language"
//                   value={profileDetail.language || ""}
//                   onChange={(e) => handleOnChange(e)}
//                   type="text"
//                   disabled
//                 />
//               </div>
//             </div>
//             <div className="col-12 md:col-6">
//               <div className="p-inputgroup">
//                 <span className="p-inputgroup-addon">
//                   <p>Access Key</p>
//                 </span>
//                 <InputText
//                   placeholder="Access Key"
//                   name="accesskey"
//                   value={profileDetail.accesskey || ""}
//                   onChange={(e) => handleOnChange(e)}
//                   type="text"
//                   disabled={disabled}
//                 />
//               </div>
//             </div>
//             <div className="col-12 md:col-6">
//               <div className="p-inputgroup">
//                 <span className="p-inputgroup-addon">
//                   <p>Is Admin</p>
//                 </span>
//                 <InputText
//                   placeholder="Is Admin"
//                   value={profileDetail.is_admin ? "Yes" : "No"}
//                   type="text"
//                   disabled
//                 />
//               </div>
//             </div>
//             <div className="col-12 md:col-6">
//               <div className="p-inputgroup">
//                 <span className="p-inputgroup-addon">
//                   <p>Primary Group</p>
//                 </span>
//                 <Dropdown
//                   value={profileDetail.primarygroup}
//                   options={profileOptions.primarygroup}
//                   name="primarygroup"
//                   onChange={(e) => handleOnChange(e)}
//                   disabled
//                   optionLabel="display_name"
//                   optionValue="value"
//                 />
//               </div>
//             </div>
//             <div className="col-12 md:col-6">
//               <div className="p-inputgroup">
//                 <span className="p-inputgroup-addon">
//                   <p>Reports To</p>
//                 </span>
//                 <InputText
//                   placeholder="Reports To"
//                   name="reports_to"
//                   value={profileDetail.reports_to_email || ""}
//                   onChange={(e) => handleOnChange(e)}
//                   type="text"
//                   disabled
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <h5>Employee Information</h5>
//       <div className="grid p-fluid">
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p> First Name</p>
//             </span>
//             <InputText
//               placeholder="First name"
//               name="first_name"
//               value={profileDetail.first_name || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Last Name</p>
//             </span>
//             <InputText
//               placeholder="Last name"
//               name="last_name"
//               value={profileDetail.last_name || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Department</p>
//             </span>
//             <InputText
//               placeholder="Department"
//               name="department"
//               value={profileDetail.department || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//       </div>
//       <div className="grid p-fluid">
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Title</p>
//             </span>
//             <InputText
//               placeholder="Title"
//               name="title"
//               value={profileDetail.title || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Primary Email</p>
//             </span>
//             <InputText
//               placeholder="Primary Email"
//               name="email"
//               value={profileDetail.email || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled
//             />
//           </div>
//         </div>

//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Secondary Mail</p>
//             </span>
//             <InputText
//               placeholder="Seconary Email"
//               name="secondary_email_id"
//               value={profileDetail.secondary_email_id || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//       </div>
//       <div className="grid p-fluid">
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Other Mail</p>
//             </span>
//             <InputText
//               placeholder="Other Email"
//               name="other_email_id"
//               value={profileDetail.other_email_id || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Office Phone</p>
//             </span>
//             <InputText
//               placeholder="Office Phone"
//               name="office_phone"
//               value={profileDetail.office_phone || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Home Phone</p>
//             </span>
//             <InputText
//               placeholder="Office Phone"
//               name="office_phone"
//               value={profileDetail.home_phone || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//       </div>
//       <div className="grid p-fluid">
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Mobile Phone</p>
//             </span>
//             <InputText
//               placeholder="Mobile Phone"
//               name="mobile_phone"
//               value={profileDetail.mobile_phone || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Secondary Phone</p>
//             </span>
//             <InputText
//               placeholder="Home Phone"
//               name="secondary_phone"
//               value={profileDetail.secondary_phone || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Fax</p>
//             </span>
//             <InputText
//               placeholder="Secondary Phone"
//               name="fax"
//               value={profileDetail.fax || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//       </div>

//       <h5>User Address</h5>
//       <div className="grid p-fluid">
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Street</p>
//             </span>
//             <InputText
//               placeholder="Street"
//               name="street"
//               value={profileDetail.street || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Region</p>
//             </span>
//             <InputText
//               placeholder="City"
//               name="region"
//               value={profileDetail.region || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>State</p>
//             </span>
//             <InputText
//               placeholder="State"
//               name="state"
//               value={profileDetail.state || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//       </div>
//       <div className="grid p-fluid">
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Country</p>
//             </span>
//             <InputText
//               placeholder="Country"
//               name="country"
//               value={profileDetail.country || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//         <div className="col-12 md:col-4">
//           <div className="p-inputgroup">
//             <span className="p-inputgroup-addon">
//               <p>Postal Code</p>
//             </span>
//             <InputText
//               placeholder="Postal Code"
//               name="postal_code"
//               value={profileDetail.postal_code || ""}
//               onChange={(e) => handleOnChange(e)}
//               disabled={disabled}
//             />
//           </div>
//         </div>
//       </div>
//       <div className="wrapper">
//         <Button
//           className="flex justify-content-center mr-10"
//           onClick={handleOnClick}
//           label="Save"
//           icon="pi pi-check"
//           type="submit"
//         />
//       </div>
//     </div>
//   );
// };

// const mapStateToProps = (state) => {
//   return {
//     user: state.user,
//   };
// };

// export default connect(mapStateToProps)(ProfileDetail);
