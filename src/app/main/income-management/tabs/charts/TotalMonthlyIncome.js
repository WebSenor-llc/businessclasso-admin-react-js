import { MenuItem, Paper, Select, Typography } from "@mui/material";
import moment from "moment";
import { useState } from "react";
import ReactApexChart from "react-apexcharts";

const months = [
    { value: 1, label: "Jan" },
    { value: 2, label: "Feb" },
    { value: 3, label: "Mar" },
    { value: 4, label: "Apr" },
    { value: 5, label: "May" },
    { value: 6, label: "Jun" },
    { value: 7, label: "Jul" },
    { value: 8, label: "Aug" },
    { value: 9, label: "Sep" },
    { value: 10, label: "Oct" },
    { value: 11, label: "Nov" },
    { value: 12, label: "Dec" },
];

function TotalMonthlyIncome({ totalMonthlyData, selectedMonth, setSelectedMonth, }) {
    const budget = totalMonthlyData[0]?.expenses_head;
    const expenses = totalMonthlyData[0]?.expenses_fill;
    const remainingBudget = budget - expenses;

    const chartOptions = {
        labels: [
            `Budget ${budget}`,
            `Other Income ${expenses}`,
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
                    Total Monthly Income :
                </Typography>

                <Select
                    label="Months"
                    defaultValue={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                >
                    {months.map((item, index) => (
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

export default TotalMonthlyIncome