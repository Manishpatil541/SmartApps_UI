import { useState, useEffect, useRef, useCallback, useContext } from "react";
import { connect } from "react-redux";
import { WidthProvider, Responsive } from "react-grid-layout";
import { Checkbox } from "primereact/checkbox";
import { Dropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import WidgetService from "./services";
import StaticSection from "./staticSection";
import ReactGridCard from "./ReactGridCard";
import axios from "../../../axiosInstance";
import moment from "moment";
import { widgetList, widgetList1 } from "./WidgetList";

import { ToastContext } from "../../../providers/ToastProvider";
// widgets

import { CustomToggle, CustomMenu } from "./customDropDown";
import DailyTasks from "./dailyTasks";

const widgetService = new WidgetService();

const ResponsiveReactGridLayout = WidthProvider(Responsive);

const DragableSection = ({ user }) => {
  // useRef for toasting while save layout pressed
  const toast = useContext(ToastContext);

  // saves only layout data from backend like {lg: 'data', md: "data" etc,.}
  const [layoutState, setLayoutState] = useState({});

  // saves show data from backend like [{id: 0, name: "widget name", show: true},{id: 1, name: "widget name", show: true}]
  const [showWidget, setShowWidget] = useState([]);

  const [events, setEvents] = useState([]);
  const [reminder, setReminder] = useState([]);
  const [reminderEvent, setReminderEvent] = useState([]);
  const [weekPlans, setWeekPlans] = useState([]);

  const getLayoutData = useCallback(() => {
    if (user) {
      widgetService
        .getUserLayoutData(user)
        .then((res) => {
          // checks for the response data array is empty
          if (res.length !== 0) {
            setLayoutState(res.layout);
            setShowWidget(res.widget_show.show);
          }
        })
        .catch((error) => {
          if (error.response.status === "404") {
            toast.showError("Data Not Found");
          }
          toast.showWarning("Something Wrong happened");
        });
    }
  }, [user]);

  // useEffect(() => {
  //   getLayoutData();
  // }, [getLayoutData]);

  useEffect(() => {
    getLayoutData();
  }, []);

  const resetLayout = () => {
    widgetService
      .getResetLayoutData()
      .then((response) => {
        setLayoutState(response.layout);
        setShowWidget(response.widget_show.show);
      })
      .then(() => {
        // Message box for  Reset toast
        toast.current.show({
          severity: "info",
          summary: "Resetted to Default",
          detail: "Save the Layout to affect in all the devices",
        });
      })
      .catch((error) => {
        if (error.response.status === "404") {
          toast.showError("Data Not Found");
        }
        toast.showWarning("Something Wrong happened");
      });
  };

  const onLayoutChange = (layout, layouts) => {
    setLayoutState({ ...layoutState, ...layouts });
  };

  // while saving
  const saveLayout = () => {
    const data = {
      layout: layoutState,
      widget_show: {
        show: showWidget,
      },
      layout_created_by: user.id,
    };

    widgetService
      .putUserLayoutData(user, data)
      .then(() => {
        // Message box for save toast
        toast.current.show({
          severity: "success",
          summary: "Success",
          detail: "Layout Saved",
        });
      })
      .catch((error) => {
        if (error.response.status === "404") {
          toast.showError("Data Not Found");
        }
        toast.showWarning("Something Wrong happened");
      });
  };

  const saveShowWidget = () => {
    const data = {
      widget_show: {
        show: showWidget,
      },
    };

    widgetService
      .patchShowData(user, data)
      .then((_) => {})
      .catch((error) => {
        if (error.response.status === "404") {
          toast.showError("Data Not Found");
        }
        toast.showWarning("Something Wrong happened");
      });
  };
  // function for updating the widget while clicking the checkbox
  const onWidgetShowChange = (e) => {
    for (const [i, w] of showWidget.entries()) {
      if (e.value.id === w.id) {
        setShowWidget((state) => {
          let newState = {
            ...w,
            show: !w.show,
          };
          state[i] = newState;
          return [...state];
        });
      }
    }
    saveShowWidget(); // save only the showWidgets in backend
    getLayoutData(); //to get the layoutdata from backend after toggling checkbox
  };

  const getTodayEvents = () => {
    axios
      .get(`/api/events/?start_date=${moment().format("YYYY-MM-DD")}`)
      .then((res) => setEvents(res.data))
      .catch((error) => {
        if (error.response.status === "404") {
          toast.showError("Data Not Found");
        }
        toast.showWarning("Something Wrong happened");
      });
  };

  const getCustomerReminders = () => {
    axios
      .get(
        `api/customer-notes/?remind_on__date=${moment().format("YYYY-MM-DD")}`
      )
      .then((res) => setReminder(res.data))
      .catch((error) => {
        if (error.response.status === "404") {
          toast.showError("Data Not Found");
        }
        toast.showWarning("Something Wrong happened");
      });
  };

  const getEventReminders = () => {
    axios
      .get(`api/events/notes/?remind_on__date=${moment().format("YYYY-MM-DD")}`)
      .then((res) => setReminderEvent(res.data))
      .catch((error) => {
        if (error.response.status === "404") {
          toast.showError("Data Not Found");
        }
        toast.showWarning("Something Wrong happened");
      });
  };

  const getThisWeeksPlan = () => {
    const tMonday = moment().startOf("isoWeek").format("DD/MM/YYYY");
    const tFriday = moment(tMonday, "DD/MM/YYYY")
      .add(4, "day")
      .format("DD/MM/YYYY");

    axios
      .get("api/planahead/")
      .then((res) => {
        let weekData = [];
        if (res.data) {
          weekData = res.data.filter(
            (w) =>
              moment(w.expiry_week, "YYYY-MM-DD") >=
                moment(tMonday, "DD/MM/YYYY") &&
              moment(w.expiry_week, "YYYY-MM-DD") <=
                moment(tFriday, "DD/MM/YYYY")
          );
        }
        setWeekPlans(weekData);
      })
      .catch((error) => {
        if (error.response.status === "404") {
          toast.showError("Data Not Found");
        }
        toast.showWarning("Something Wrong happened");
      });
  };

  useEffect(() => {
    getTodayEvents();
    getCustomerReminders();
    getEventReminders();
    getThisWeeksPlan();
  }, []);

  return (
    <div>
      <div className="text-center my-3">
        <DailyTasks
          events={events}
          reminder={reminder}
          reminderEvent={reminderEvent}
          weekPlans={weekPlans}
        />
        <Link to="/crm/timeline">
          <button className="btn btn-secondary mr-4 d-inline">Timeline</button>
        </Link>
        {/* <button className="btn btn-danger mr-4 d-inline" onClick={resetLayout}>
          Reset Layout
        </button>
        <button className="btn btn-success mr-4 d-inline" onClick={saveLayout}>
          Save Layout
        </button> */}
        {/* <Dropdown className="d-inline">
          <Dropdown.Toggle as={CustomToggle} id="dropdown-custom-components">
            Add Widget
          </Dropdown.Toggle>
          <Dropdown.Menu as={CustomMenu} className="overflow-scroll">
            {showWidget.map((widget) => {
              return (
                <div key={widget.id} className="field-checkbox">
                  <Checkbox
                    inputId={widget.name}
                    name="widget"
                    value={widget}
                    onChange={onWidgetShowChange}
                    checked={widget.show ? true : false}
                  />
                  <Dropdown.Item eventKey={widget.id}>
                    {widget.name}
                  </Dropdown.Item>
                </div>
              );
            })}
          </Dropdown.Menu>
        </Dropdown> */}
      </div>
      <StaticSection />
      <div className="static-widget-container" style={{ display: "flex" }}>
        {Object.entries(widgetList).map(([name, widget]) => {
          return (
            <div key={name} style={{ width: 600, height: 400, padding: 8 }}>
              <ReactGridCard header={name} staticWidget>
                {widget}
              </ReactGridCard>
            </div>
          );
        })}
      </div>
      <hr/>
      <div className="static-widget-container" style={{ display: "flex" }}>
        {Object.entries(widgetList1).map(([name, widget]) => {
          return (
            <div key={name} style={{ width: 650, height: 400, padding: 8 }}>
              <ReactGridCard header={name} staticWidget>
                {widget}
              </ReactGridCard>
            </div>
          );
        })}
      </div>
      {/* <ResponsiveReactGridLayout
        className="layout"
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        rowHeight={30}
        layouts={layoutState}
        draggableHandle=".grid-drag-control"
        onLayoutChange={(layout, layouts) => onLayoutChange(layout, layouts)}
      >
        {showWidget
          .filter((w) => w.show)
          .map((widget) => {
            return (
              <div key={widget.id}>
                <ReactGridCard header={widget.id}>
                  {widgetList[widget.id]}
                </ReactGridCard>
              </div>
            );
          })}
      </ResponsiveReactGridLayout> */}
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(DragableSection);
