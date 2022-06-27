import React, { useEffect, useState } from 'react';
import { Chart } from 'primereact/chart';
import PlanningService from '../service';
import { Dropdown } from "primereact/dropdown";


const chartService = new PlanningService();

const StackedGraph = (selectedGraph) => {
    const [graphData, setGraphData] = useState([]);
    const [filteredData, setfilteredData] = useState([]);
    const [bdeData, setBdeData] = useState([]);
    const [stackedData, setStackedData] = useState([]);
    const [selectedYear, setSelectedYear] = useState("");
    
    const [options, setOptions] = useState({
        year: { choices: [] },
    });

    useEffect(() => {
        chartService
            .getRevenuePlanningOptions()
            .then((res) => setOptions(res.options))
            .catch((err) => console.error(err));

    }, []);
    //    console.log(selectedGraph.name)
    useEffect(() => {
        chartService
            .getDepartmentDetails()
            .then((data) => {
                setGraphData(data)
            });
    }, [])

    useEffect(() => {

        let bdeData = {}
        let bdeNamesMap = {}
        let data
        data = graphData.filter(yr => yr.year === selectedYear)

        for (let index = 0; index < data.length; index++) {
            const d = data[index];

            bdeNamesMap[d.industry] = d.industry_name

            if (bdeData[d.industry]) {
                bdeData[d.industry] = bdeData[d.industry] + Number(d.target_value)
            } else {
                bdeData[d.industry] = Number(d.target_value)
            }
        }
        setBdeData(bdeData)

        const stackedData = ({
            labels: Object.keys(bdeData).map(k => bdeNamesMap[k]),
            datasets: [{
                type: 'bar',
                label: 'target_value',
                backgroundColor: '#42A5F5',
                data: Object.values(bdeData)
            }
            ]

        });
        setStackedData(stackedData)

    }, [selectedYear, graphData]);

    const getLightTheme = () => {
        let stackedOptions = {
            maintainAspectRatio: false,
            aspectRatio: .8,
            plugins: {
                tooltips: {
                    mode: 'index',
                    intersect: false
                },
                legend: {
                    labels: {
                        color: '#495057'
                    }
                }
            },
            scales: {
                x: {
                    stacked: true,
                    ticks: {
                        color: '#495057'
                    },
                    grid: {
                        color: '#ebedef'
                    }
                },
                y: {
                    stacked: true,
                    ticks: {
                        color: '#495057'
                    },
                    grid: {
                        color: '#ebedef'
                    }
                }
            }
        };

        return {
            stackedOptions,
        }
    }

    const { stackedOptions } = getLightTheme();

    return (
        <div className="grid">
            <div className="col-2">
                <Dropdown
                    value={selectedYear}
                    options={options?.year?.choices}
                    optionLabel="display_name"
                    optionValue="value"
                    filter
                    filterBy="display_name"
                    onChange={(e) => setSelectedYear(e.target.value)}
                    placeholder="Year"
                    style={{ width: "180px" }}
                />
            </div>
            <div className="col-10">
                <div className="card">
                    <h5 style={{ marginLeft: "40%", marginBottom: "20px" }}>
                        Department Target Value</h5>
                    <Chart type="bar" data={stackedData}
                        options={stackedOptions}
                        style={{ height: "26em" }}
                    />
                </div>
            </div>

        </div>
    )
}

export default StackedGraph

