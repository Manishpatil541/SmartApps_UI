// import axios from "../../axiosInstance";

// export default class ProfileService {
//   getProfileDetails = (user) => {
//     return axios.get(`api/profile/${user.id}`).then((res) => res.data);
//   };

//   patchProfileDetail = (user, data) => {
//     return axios
//       .patch(`api/profile/${user.id}/`, data, {
//         headers: {
//           "content-type": "multipart/form-data",
//         },
//       })
//       .then((res) => res.data);
//   };

//   getProfileOptions = () => {
//     return axios.options("api/profile/").then((res) => res.data.actions.POST);
//   };
// }
