import { MenuItem, Paper, Select, Typography } from "@mui/material";
import moment from "moment";
import { useState } from "react";
import ReactApexChart from "react-apexcharts";

const years = [{ value: 2023, label: "2023" }];

function TotalAnnuallyIncome({ totalAnnuallyData, selectedYear, setSelectedYear, }) {
    const budget = totalAnnuallyData[0]?.expenses_head;
    const expenses = totalAnnuallyData[0]?.expenses_fill;
    const remainingBudget = budget - expenses;

    const chartOptions = {
        labels: [
            `Budget ${budget}`,
            `Income ${expenses}`,
            `Remaining Budget ${remainingBudget}`,
        ],
        colors: ["#008FFB", "#FF4560", "#33CC33"],
        dataLabels: {
            enabled: true,
            formatter: (val, opts) => {
                return opts.w.config.series[opts.seriesIndex] + ": " + val;
            },
        },
    };
    const chartSeries = [budget, expenses, remainingBudget];

    return (
        <Paper className="flex flex-col flex-auto shadow rounded-2xl overflow-auto p-24 min-h-[400px]">
            <div className="flex flex-col sm:flex-row items-start justify-between">
                <Typography className="text-lg font-medium tracking-tight leading-6 truncate">
                    Total Annually Income :
                </Typography>

                <Select
                    label="Year"
                    defaultValue={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                >
                    {years.map((item, index) => (
                        <MenuItem key={index} value={item.value}>
                            {item.label}
                        </MenuItem>
                    ))}
                </Select>
            </div>

            <div className="mt-3">
                {budget === 0 ? (
                    <Typography className="font-semibold text-lg">No Data !!</Typography>
                ) : (
                    <ReactApexChart
                        options={chartOptions}
                        series={chartSeries}
                        type="donut"
                        height={350}
                    />
                )}
            </div>
        </Paper>
    )
}

export default TotalAnnuallyIncome