import { Paper, Typography } from "@mui/material";
import ReactApexChart from "react-apexcharts";

function AnnuallyIncome({ annuallyData }) {
    const years = annuallyData?.map((data) => data.year);
    const budgets = annuallyData?.map((data) => data.expenses_head);
    const expenses = annuallyData?.map((data) => data.expenses_fill);

    const options = {
        chart: {
            id: "yearly-expenses-chart",
        },
        xaxis: {
            categories: years,
        },
        yaxis: {
            title: {
                text: "Amount",
            },
        },
        title: {
            text: "Annually Income",
            align: "center",
        },
    };

    const series = [
        {
            name: "Budget",
            data: budgets,
        },
        {
            name: "Income",
            data: expenses,
        },
    ];

    return (
        <Paper className="flex flex-col flex-auto shadow rounded-2xl overflow-auto p-24 min-h-[400px]">
            <div className="flex flex-col sm:flex-row items-start justify-between">
                <Typography className="text-lg font-medium tracking-tight leading-6 truncate">
                    Annually Income v/s Budget :
                </Typography>
            </div>

            <div className="flex flex-col flex-auto mt-24">
                <ReactApexChart
                    options={options}
                    series={series}
                    type="bar"
                    height={350}
                />
            </div>
        </Paper>
    )
}

export default AnnuallyIncome