import { Paper, Typography } from "@mui/material";
import ReactApexChart from "react-apexcharts";

function MonthwiseIncome({ monthlyData }) {
    const months = monthlyData?.map((entry) => entry.month);
    const budgetAmounts = monthlyData?.map((entry) => entry.expenses_head);
    const expensesAmounts = monthlyData?.map((entry) => entry.expenses_fill);

    const chartData = [
        {
            name: "Budget",
            data: budgetAmounts,
        },
        {
            name: "Income",
            data: expensesAmounts,
        },
    ];

    const options = {
        chart: {
            type: "bar",
            stacked: false,
        },
        plotOptions: {
            bar: {
                horizontal: false,
            },
        },
        xaxis: {
            categories: months,
        },
        yaxis: {
            title: {
                text: "Amount",
            },
        },
        fill: {
            opacity: 1,
            type: "solid",
        },
        title: {
            text: "Monthly Income",
            align: "center",
        },
    };

    return (
        <Paper className="flex flex-col flex-auto shadow rounded-2xl overflow-auto p-24 min-h-[400px]">
            <div className="flex flex-col sm:flex-row items-start justify-between">
                <Typography className="text-lg font-medium tracking-tight leading-6 truncate">
                    Month Wise Budget v/s Income :
                </Typography>
            </div>

            <div className="flex flex-col flex-auto mt-24">
                <ReactApexChart
                    options={options}
                    series={chartData}
                    type="bar"
                    height="100%"
                    width="100%"
                />
            </div>
        </Paper>
    )
}

export default MonthwiseIncome