import { useState, useEffect } from "react";
import { Dropdown } from "primereact/dropdown";
import { Timeline } from "primereact/timeline";
import { confirmDialog } from "primereact/confirmdialog";
import moment from "moment";
import { Button } from "primereact/button";
import { InputTextarea } from "primereact/inputtextarea";
import { DROPDOWN_FILTERS } from "./constants";
import EventService from "../service";
import "./planAhead.scss";
import { Dialog } from 'primereact/dialog';

const eventService = new EventService();

export default function PanelItem({ item }) {
  const [dropdownValue, setDropDownValue] = useState();
  const [disabled, setDisabled] = useState(false);
  const [itemData, setItemData] = useState();
  const [comment, setComment] = useState("");
  const [displayBasic, setDisplayBasic] = useState(false);

  useEffect(() => {
    setItemData(item);
    const logArray = item.plan_ahead_types.log;
    if (logArray[logArray.length - 1].value === "Completed") {
      setDisabled(true);
    } else if (logArray[logArray.length - 1].name === "Timestamp") {
      if (
        moment(moment().format("YYYY-MM-DD")).isSame(
          logArray[logArray.length - 1].date
        )
      ) {
        setDisabled(true);
      }
    }
  }, [item]);

  const accept = (e) => {
    const _value = e.value;
    if (_value === "Completed") {
      setDisabled(true);
      const addData = {
        date: moment().format("YYYY-MM-DD"),
        value: _value,
      };
      itemData.plan_ahead_types.log.push(addData);
      itemData["completed"] = true;
      eventService
        .putPlanAhead(itemData.company_name, itemData)
        .then((_) => {
          console.log("success");
        })
        .then((_) => setDropDownValue(_value))
        .catch((err) => console.error(err));
    } else if (_value === "Next Week") {
      // adding plan ahead array log
      const _addData = {
        date: moment().format("YYYY-MM-DD"),
        value: _value,
      };
      // changing expiry week
      const _data = {
        expiry_week: moment(itemData.expiry_week, "YYYY-MM-DD")
          .add(1, "week")
          .format("YYYY-MM-DD"),
      };

      itemData.plan_ahead_types.log.push(_addData);
      eventService
        .putPlanAhead(itemData.company_name, itemData)
        .then((_) => console.log("Next Week Added"))
        .then((_) => setDropDownValue(_value))
        .then((_) => {
          eventService
            .patchPlanAhead(itemData.company_name, _data)
            .then((_) => {
              console.log("Next Week");
            })
            .catch((err) => console.error(err));
        })
        .catch((err) => console.error(err));
    } else if (_value === "Timestamp") {
      // for timestamp
      const _timeStamp = moment().format("MMMM Do YYYY, h:mm:ss a");
      const _addData = {
        date: moment().format("YYYY-MM-DD"),
        value: _timeStamp,
        name: "Timestamp",
      };
      itemData.plan_ahead_types.log.push(_addData);
      eventService
        .putPlanAhead(itemData.company_name, itemData)
        .then((_) => {
          console.log("success");
        })
        .then((_) => setDropDownValue(_value))
        .then((_) => setDisabled(true))
        .catch((err) => console.error(err));
    } else {
      // for not available, partially complete and yet to start
      const _addData = {
        date: moment().format("YYYY-MM-DD"),
        value: _value,
      };
      itemData.plan_ahead_types.log.push(_addData);
      eventService
        .putPlanAhead(itemData.company_name, itemData)
        .then((_) => {
          console.log("success");
        })
        .then((_) => setDropDownValue(_value))
        .catch((err) => console.error(err));
    }
  };

  const reject = (e) => {
    console.log(e.value);
  };

  const onYes = () => {
    setDisplayBasic(false);
    const _addData = {
      date: moment().format("YYYY-MM-DD"),
      value: "Partially Complete",
      comment: comment,
    };
    itemData.plan_ahead_types.log.push(_addData);
    eventService
      .putPlanAhead(itemData.company_name, itemData)
      .then((_) => {
        console.log("success");
      })
      .then((_) => setDropDownValue("Partially Complete"))
      .catch((err) => console.error(err));
  };

  const renderFooter = () => {
    return (
      <div>
        <Button
          label="Yes"
          icon="pi pi-check"
          onClick={() => onYes()}
          autoFocus
        />
      </div>
    );
  };

  const onDropDownClick = (e) => {
    if (e.value !== "Partially Complete") {
      confirmDialog({
        message: "Are you sure you want to proceed?",
        header: "Confirmation",
        icon: "pi pi-exclamation-triangle",
        accept: () => accept(e),
        reject: () => reject(e),
      });
    } else {
      setDisplayBasic(true);
    }
  };

  return (
    <div key={item.company_name} className="contain">
      <div className="flex justify-content-between">
        <h4>{item.customer_name}</h4>
        <div>
          <div className="">
            <span className="p-float-label">
              <Dropdown
                id="dropdown"
                value={dropdownValue}
                options={DROPDOWN_FILTERS}
                onChange={(e) => onDropDownClick(e)}
                style={{ width: "220px" }}
                disabled={disabled}
              />
              <label htmlFor="dropdown" style={{ width: "130px" }}>
                Plan Ahead Types
              </label>
            </span>
            <Dialog
              header="Comments"
              visible={displayBasic}
              style={{ width: "30vw" }}
              footer={renderFooter}
              onHide={() => setDisplayBasic(false)}
            >
              <InputTextarea
                rows={5}
                cols={40}
                autoResize
                onChange={(e) => setComment(e.target.value)}
              ></InputTextarea>
            </Dialog>
          </div>
        </div>
      </div>
      <h6>Logs</h6>
      <Timeline
        value={item.plan_ahead_types.log}
        opposite={(timelineItem) => timelineItem.date}
        content={(timelineItem) => (
          <span>
            <small className="p-text-secondary">{timelineItem.value}</small>
            {timelineItem.comment ? (
              <>
                <br />
                <small className="p-text-primary">{timelineItem.comment}</small>
              </>
            ) : null}
          </span>
        )}
      />
    </div>
  );
}
