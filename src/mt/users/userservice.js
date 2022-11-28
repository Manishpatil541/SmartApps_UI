import axios from "../../axiosInstance";

export default class UserService {

    getUserDetails = () => {
        return axios.get(`api/profile/`).then((res) => res.data);
    };

    addUser = (data) => {
        return axios.post("api/profile/", data).then((res) => { return res.data });
    };

    getUserOptions = () => {
        return axios
            .options("api/profile/")
            .then((response) => {
                return {
                    options: response.data.actions.POST,
                    default: response.data.default,
                };
            });
    };

    getProfileDetails = (user) => {
        return axios.get(`api/profile/${user.id}`).then((res) => res.data);
    };

    updateUser = (id, data) => {
        return axios
            .patch(`/api/profile/${id}/`, data)
            .then((res) => {
                return res.data;
            });
    };


}