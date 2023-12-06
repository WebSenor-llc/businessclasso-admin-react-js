import { Typography } from "@mui/material"

function LiabilityTable({ balanceSheet, total }) {
    return (
        <div className="w-full">
            <Typography className="font-semibold mb-20" variant="h5">Liabilities</Typography>
            <table className="simple">
                <thead className="border bg-[#f1f5f9]">
                    <tr className="border-t">
                        <th>
                            <Typography className="font-semibold">LIABILITIES</Typography>
                        </th>
                        <th>
                            <Typography className="font-semibold">AMOUNT</Typography>
                        </th>
                    </tr>
                </thead>
                <tbody className="border">
                    {balanceSheet?.liabilities?.map((liability, key) => {
                        return (
                            <tr key={key}>
                                <td>
                                    <span className="truncate">{liability?.title}</span>
                                </td>
                                <td>
                                    <span className="truncate">{liability?.amount}</span>
                                </td>
                            </tr>
                        )
                    })}
                    <tr>
                        <td>
                            <span className="font-medium truncate">Liabilities Total</span>
                        </td>
                        <td>
                            <span className="font-medium truncate">{total?.liability}</span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default LiabilityTable