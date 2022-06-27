import React, { useState, useEffect } from "react";
import axios from "../../axiosInstance";
import { Link, useLocation } from "react-router-dom";
import "./Search.css";

const Search = () => {
  let query = new URLSearchParams(useLocation().search);

  let location = useLocation();

  const [term, setTerm] = useState(query.get("q"));
  const [results, setResults] = useState({});

  useEffect(() => {
    setTerm(query.get("q"));
    search();

    // eslint-disable-next-line
  }, [term, location]); // listen to location change

  const search = async () => {
    if (term) {
      const { data } = await axios.get(`api/search?q=${term}`);
      setResults(data);
    }
  };

  const searchResults = Object.entries(results).map(([key, value]) => {
    return value.map((r) => {
      if (key === "customer") {
        return (
          <div className="item" key={r.id}>
            <div className="content">
              <Link to={"/customer/" + r.id} className="header">
                {r.customer}
              </Link>
              <div className="content-body">
                Customer <strong>{r.customer}</strong> With All Stage Details
                and <strong>{r.industry_name}</strong> Industry Information for{" "}
                <strong>{r.country_name}</strong> Location
              </div>
            </div>
          </div>
        );
      } else if (key === "event") {
        return (
          <div className="item" key={r.id}>
            <div className="content">
              <Link to={"/event/" + r.id} className="header">
                {r.customer_name_value}
              </Link>
              <div className="content-body">
                <strong>{r.customer_name_value}</strong> Event With Contact
                Person <strong>{r.contact_name} </strong>
                Having <strong>{r.activity_type} </strong>
                Activity & <strong>{r.status_type} </strong>
                Status With <strong>{r.priority_type} </strong>
                Priority.
              </div>
            </div>
          </div>
        );
      } else if (key === "newinquiry") {
        return (
          <div className="item" key={r.id}>
            <div className="content">
              <Link to={"/inquiry/" + r.id} className="header">
                {r.irr_no}
              </Link>
              <div className="content-body">
                <strong>{r.customername} </strong>
                With All Inquiry Details for IRR Number
                <strong>{r.irr_no}</strong>
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className="item" key={r.id}>
          <div className="content">
            <Link to={"/customerpo/" + r.id} className="header">
              {r.customer}
            </Link>
            <div className="content-body">
              Customer <strong>{r.customer} </strong>
              with PO No:<strong> {r.po_no}</strong>
              and Quotation No:
              <strong>{r.quotation_no} </strong>
              for <strong>{r.region_name}</strong>
              Location with Invoice and Consignee Details!.
            </div>
          </div>
        </div>
      );
    });
  });

  const checkIfEmpty = (array) => {
    // checks if the array is empty and if the nested array is also empty
    return (
      Array.isArray(array) && (array.length === 0 || array.every(checkIfEmpty))
    );
  };

  return (
    <div>
      <div className="search-list">
        {!checkIfEmpty(searchResults) ? (
          <div className="search-table">{searchResults}</div>
        ) : (
          <div className="search-table">No Results Found!</div>
        )}
      </div>
    </div>
  );
};

export default Search;
