import {
  React,
  useRef,
  useEffect,
  useState,
  useLayoutEffect,
  useContext,
} from "react";
import axios from "../../../axiosInstance";
import { useMediaQuery } from "react-responsive";

import { Link } from "react-router-dom";
import { Button } from "primereact/button";

import * as am4core from "@amcharts/amcharts4/core";
import * as am4maps from "@amcharts/amcharts4/maps";

import am4geodata_worldLow from "@amcharts/amcharts4-geodata/worldLow";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";
import { ToastContext } from "../../../providers/ToastProvider";

am4core.useTheme(am4themes_animated);

export default function CustomerBubbleMap() {
  const customerBubbleMap = useRef(null);
  const toast = useContext(ToastContext);
  const [countryCount, setCountryCount] = useState([]);

  const isltTablet = useMediaQuery({ query: "(max-width: 426px)" });

  const getCountryCount = () => {
    axios
      .get("api/country-count")
      .then((res) => setCountryCount(res.data))
      .catch((_) => toast.showWarning("There was an error fetching data"));
  };

  const data = countryCount.map((data) => {
    return {
      id: data.country,
      name: data.country__name,
      value: data.country__count,
      // customers: data.customers.map((customer) => customer.customer),
    };
  });

  useEffect(() => {
    getCountryCount();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useLayoutEffect(() => {
    const chart = am4core.create("customer-bubble-map", am4maps.MapChart);

    // chart.responsive.enabled = true;

    // Set map definition
    chart.geodata = am4geodata_worldLow;

    // Set projection
    chart.projection = new am4maps.projections.Miller();

    // Create map polygon series
    var polygonSeries = chart.series.push(new am4maps.MapPolygonSeries());

    // Configure series
    var polygonTemplate = polygonSeries.mapPolygons.template;
    polygonTemplate.tooltipText = "{name}";
    polygonTemplate.fill = am4core.color("#74B266");

    // Create hover state and set alternative fill color
    var hs = polygonTemplate.states.create("hover");
    hs.properties.fill = am4core.color("#367B25");

    polygonSeries.exclude = ["AQ"];
    polygonSeries.useGeodata = true;
    polygonSeries.nonScalingStroke = true;
    polygonSeries.strokeWidth = 0.5;
    polygonSeries.calculateVisualCenter = true;

    polygonSeries.events.on("validated", function () {
      imageSeries.invalidate();
    });

    var imageSeries = chart.series.push(new am4maps.MapImageSeries());
    imageSeries.data = data;
    imageSeries.dataFields.value = "value";

    imageSeries.properties.fill = am4core.color("blue");

    var imageTemplate = imageSeries.mapImages.template;
    imageTemplate.nonScaling = true;

    imageTemplate.properties.fill = am4core.color("blue");

    imageTemplate.adapter.add("latitude", function (latitude, target) {
      var polygon = polygonSeries.getPolygonById(
        target.dataItem.dataContext.id
      );
      if (polygon) {
        return polygon.visualLatitude;
      }
      return latitude;
    });

    imageTemplate.adapter.add("longitude", function (longitude, target) {
      var polygon = polygonSeries.getPolygonById(
        target.dataItem.dataContext.id
      );
      if (polygon) {
        return polygon.visualLongitude;
      }
      return longitude;
    });

    var circle = imageTemplate.createChild(am4core.Circle);
    // circle.propertyFields.fill = am4core.color("blue");
    circle.fillOpacity = 0.7;
    // circle.tooltipText = "{name}: {value}: {customers}"
    circle.tooltipHTML =
      "<h5>{name}</h5> No.of.customers: <strong>{value}</strong>";

    imageSeries.heatRules.push({
      target: circle,
      property: "radius",
      min: 5,
      max: 20,
      dataField: "value",
    });

    var label = imageTemplate.createChild(am4core.Label);
    label.text = "{name}";
    label.fontSize = isltTablet ? "0.75rem" : "1rem";
    label.horizontalCenter = "middle";
    label.padding(0, 0, 0, 0);
    label.adapter.add("dy", function (dy, target) {
      var circle = target.parent.children.getIndex(0);
      return circle.pixelRadius;
    });

    // disable zoom
    // chart.seriesContainer.draggable = false;
    // chart.seriesContainer.resizable = false;
    chart.maxZoomLevel = 10;

    // chart.responsive.enabled = true;

    // chart.properties.fill = am4core.color("blue")

    customerBubbleMap.current = chart;

    return () => {
      chart.dispose();
    };
  }, [countryCount, data, isltTablet]);

  return (
    <>
      <div
        id="customer-bubble-map"
        ref={customerBubbleMap}
        style={{
          position: "relative",
          width: isltTablet ? "375px" : "600px",
          height: isltTablet ? "275px" : "450px",
        }}
      ></div>
      <Button className="p-button-text float-right">
        <Link to="/crm/customer">Show all</Link>
      </Button>
    </>
  );
}
