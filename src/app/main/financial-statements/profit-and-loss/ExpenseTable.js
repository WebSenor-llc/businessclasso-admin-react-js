import { Typography } from "@mui/material"

function ExpenseTable({ profitAndLoss, total }) {
    return (
        <div className="w-full">
            <Typography className="text-center font-semibold mb-20" variant="h5">
                Expenses
            </Typography>
            <table className="simple">
                <thead className="border bg-[#f1f5f9]">
                    <tr className="border-t">
                        <th>
                            <Typography className="font-semibold">EXPENSES</Typography>
                        </th>
                        <th>
                            <Typography className="font-semibold">AMOUNT</Typography>
                        </th>
                    </tr>
                </thead>
                <tbody className="border">
                    {profitAndLoss?.expenses?.map((expense, key) => {
                        return (
                            <tr key={key}>
                                <td>
                                    <span className="truncate">{expense?.title}</span>
                                </td>
                                <td>
                                    <span className="truncate">{expense?.amount}</span>
                                </td>
                            </tr>
                        )
                    })}
                    <tr>
                        <td>
                            <span className="font-medium truncate">Expense Total</span>
                        </td>
                        <td>
                            <span className="font-medium truncate">{total?.expense}</span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default ExpenseTable