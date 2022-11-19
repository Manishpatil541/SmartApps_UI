import axios from "../../axiosInstance";

export default class ForgotSwipeSevice {
  postIntime = data => {
    return axios.post("api/forget_swipe/Forget_swipe/", data).then(res => {
      return res.data;
    });
  };
  postOuttime = data => {
    return axios.post("api/forget_swipe/Forget_swipe/", data).then(res => {
      return res.data;
    });
  };
  postInOuttime = data => {
    return axios.post("api/forget_swipe/Forget_swipe/", data).then(res => {
      return res.data;
    });
  };
  postOdd = data => {
    return axios.post("api/forget_swipe/Forget_swipe/", data).then(res => {
      return res.data;
    });
  };
  getfotgotswipe = data => {
    return axios.get("api/forget_swipe/Forget_swipe/", data).then(res => {
      return res.data;
    });
  };

  patchManagercomment = (id, data) => {
    return axios
      .patch(`api/forget_swipe/Forget_swipe/${id}/`, data)
      .then(res => {
        return res.data;
      });
  };

  getMforgotswipe = () => {
    return axios.options("api/forget_swipe/Forget_swipe/").then(response => {
      return {
        options: response.data.actions.POST,
        default: response.data.default
      };
    });
  };

  patchCancelForgotSwipe = (id, actions = "") => {
    return axios
      .patch(
        `api/forget_swipe/Forget_swipe/${id}/${actions ? actions + "/" : ""}`
      )
      .then(res => {
        return res.data;
      });
  };

  patchManagerForgotSwipeApprove = (id, data, actions = "") => {
    return axios
      .patch(
        `api/forget_swipe/Forget_swipe/${id}/${actions ? actions + "/" : ""}`,
        data
      )
      .then(res => {
        return res.data;
      });
  };

  getLeaveOptions = () => {
    return axios
      .options("api/forget_swipe/Forget_swipe")
      .then((response) => {
        return {
          options: response.data.actions.POST,
          default: response.data.default,
        };
      });
  };
}
