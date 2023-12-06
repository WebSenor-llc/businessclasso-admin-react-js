import { Typography } from "@mui/material"

function AssetsTable({ balanceSheet, total }) {
    return (
        <div className="w-full">
            <Typography className="font-semibold mb-20" variant="h5">Assets</Typography>
            <table className="simple">
                <thead  className="border bg-[#f1f5f9]">
                    <tr className="border-t">
                        <th>
                            <Typography className="font-semibold">ASSETS</Typography>
                        </th>
                        <th>
                            <Typography className="font-semibold">AMOUNT</Typography>
                        </th>
                    </tr>
                </thead>
                <tbody className="border">
                    {balanceSheet?.assets?.map((asset, key) => {
                        return (
                            <tr key={key}>
                                <td>
                                    <span className="truncate">{asset?.title}</span>
                                </td>
                                <td>
                                    <span className="truncate">{asset?.amount}</span>
                                </td>
                            </tr>
                        )
                    })}
                    <tr>
                        <td>
                            <span className="font-medium truncate">Assets Total</span>
                        </td>
                        <td>
                            <span className="font-medium truncate">{total?.asset}</span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default AssetsTable