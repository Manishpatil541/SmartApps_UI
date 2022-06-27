import { React, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
import axios from "../../axiosInstance";
import { ProgressSpinner } from 'primereact/progressspinner';

export default function ConfirmrProject() {

  const { projectId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`api/project_create/confirm_project/${projectId}`)
      .then((_) => navigate("/pmt/projecreate"))
      .catch((_) => ("There was an error"));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return <>
      <ProgressSpinner  style={{width: '200px', height: '200px', aligncontent: "center" }} />
  </>;
}
