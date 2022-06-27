import Chart from "react-apexcharts";
import { useState, useEffect } from "react";
import PlanningService from "../service"

const chartService = new PlanningService();

const PoBarGraph = ({ selectedBdeId, bdeName, selectedTitle, graphData }) => {

    const [chartData, setChartData] = useState([]);
    const [name, setName] = useState("Bde");

    // const [filteredData, setfilteredData] = useState([]);
    // console.log(bdeName)

    // useEffect(() => {
    //     chartService
    //         .getChartDetails()
    //         .then((data) => setfilteredData(data));
    // }, [])

    const [options, setOptions] = useState({
        chart: {
            id: "basic-bar"
        },
        xaxis: {
            categories: []
        },
        colors: ['#f7712c']

        // title: {
        //     text: `${bdeName}'s Data Country-wise`,
        // }
    });

    useEffect(() => {

        setChartData([])

        if (selectedBdeId) {
            let data
            if (selectedTitle.name === "BDE") {
                data = graphData.filter(bde => bde.created_by === Number(selectedBdeId))
                setName("Country")

            } else if (selectedTitle.name === "Customer") {
                data = graphData.filter(bde => bde.customer_name === Number(selectedBdeId))
                setName("Country")

            } else if (selectedTitle.name === "Department") {
                data = graphData.filter(bde => bde.industry_id === Number(selectedBdeId))
            } else if (selectedTitle.name === "Region") {
                data = graphData.filter(bde => bde.region_alpha3 === (selectedBdeId))
                setName("BDE")
                
            }

            if (data) {
                let countryData = {}
                // console.log(countryData)
                for (let index = 0; index < data.length; index++) {
                    const d = data[index];

                    if (selectedTitle.name === "Department") {
                        {
                            if (countryData[d.region]) {
                                countryData[d.region] = countryData[d.region] + Number(d.total_amount)
                            } else {
                                countryData[d.region] = Number(d.total_amount)
                            }
                        }
                    } else if (selectedTitle.name === "BDE") {
                        {
                            if (countryData[d.region_name]) {
                                countryData[d.region_name] = countryData[d.region_name] + (d.designer.length > 0 ? d.designer[0].amount : 0)
                            } else {
                                countryData[d.region_name] = (d.designer.length > 0 ? d.designer[0].amount : 0)
                            }
                        }
                    } else if (selectedTitle.name === "Customer") {
                        {
                            if (countryData[d.region_alpha3]) {
                                countryData[d.region_alpha3] = countryData[d.region_alpha3] + (d.designer.length > 0 ? d.designer[0].amount : 0)
                            } else {
                                countryData[d.region_alpha3] = (d.designer.length > 0 ? d.designer[0].amount : 0)
                            }
                        }
                    } else if (selectedTitle.name === "Region") {
                        {
                            if (countryData[d.created_by_name]) {
                                countryData[d.created_by_name] = countryData[d.created_by_name] + (d.designer.length > 0 ? d.designer[0].amount : 0)
                            } else {
                                countryData[d.created_by_name] = (d.designer.length > 0 ? d.designer[0].amount : 0)
                            }
                        }
                    }
                }
                setChartData([{
                    name: "Value",
                    data: Object.keys(countryData).map(c => countryData[c]
                    )
                }])
                setOptions({
                    chart: {
                        id: "basic-bar"
                    },
                    xaxis: {
                        categories: Object.keys(countryData)
                    }

                    // title: {
                    //     text: `${bdeName}'s Data Country-wise`,
                    // }
                })
            }
        }
    }, [selectedBdeId]);

    return (
        <div className="app">
            <div className="row">
                <div className="mixed-chart">
                    <h6 style={{ paddingLeft: "20px", fontWeight: "bold" }}>
                        {bdeName} :-- {name}</h6>
                    <Chart
                        options={options}
                        series={chartData}
                        type="bar"
                        width={420}
                        height={300}
                    />
                </div>
            </div>
        </div>
    );
}

export default PoBarGraph;
