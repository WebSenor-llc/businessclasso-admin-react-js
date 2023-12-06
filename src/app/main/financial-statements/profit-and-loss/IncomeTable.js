import { Typography } from "@mui/material"

function IncomeTable({ profitAndLoss, total }) {
    return (
        <div className="w-full">
            <Typography className="text-center font-semibold mb-20" variant="h5">
                Income
            </Typography>
            <table className="simple">
                <thead className="border bg-[#f1f5f9]">
                    <tr className="border-t">
                        <th>
                            <Typography className="font-semibold">INCOME</Typography>
                        </th>
                        <th>
                            <Typography className="font-semibold">AMOUNT</Typography>
                        </th>
                    </tr>
                </thead>
                <tbody className="border">
                    {profitAndLoss?.income?.map((income, key) => {
                        return (
                            <tr key={key}>
                                <td>
                                    <span className="truncate">{income?.title}</span>
                                </td>
                                <td>
                                    <span className="truncate">{income?.amount}</span>
                                </td>
                            </tr>
                        )
                    })}
                    <tr>
                        <td>
                            <span className="font-medium truncate">Income Total</span>
                        </td>
                        <td>
                            <span className="font-medium truncate">{total?.income}</span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default IncomeTable