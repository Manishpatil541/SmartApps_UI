import React from "react";
 
import { useNavigate } from "react-router-dom";
const HeaderLMT = () => {
  const navigate = useNavigate();

  const items = [
    {
      // label: "Home",
      icon: "pi pi-th-large",
      items: [
        {
          label: "Smart_CRM",
           
          command: () => navigate("/crm"),
        },
        {
          label: "Smart_LMT",
           
          command: () => navigate("/lmt"),
        },
       
        {
          label: "Miscellaneous Tools",
           
          // command: () => navigate("/lmt"),
        },
      ],
 
}]
};

export default HeaderLMT;
