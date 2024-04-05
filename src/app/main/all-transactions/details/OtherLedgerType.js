import FuseLoading from "@fuse/core/FuseLoading"
import { useEffect, useState } from "react"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import apiService from "src/app/services/apiService/apiService"
import formattedTitle from "src/utils/formattedTitle"
import { Typography } from "@mui/material"
import dayjs from "dayjs"
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound"

function OtherLedgerType({ user, params, show, setShow }) {
    const [data, setData] = useState([])
    const [loading, setloading] = useState(false)
    const [noDataFound, setNoDataFound] = useState(false)

    function getAllTransactionDetails() {
        setloading(true)
        const query = `?transaction_id=${params?.other_id}&transaction_type=${params?.transaction_type}`
        apiService.getAllTransactionDetails(query).then(res => {
            if (res?.code == 200) {
                const temp = []
                let resData = res?.data
                if (params?.transaction_type == "Expenses" || params?.transaction_type == "Other_Income") {
                    resData = res?.data?.expenses
                }
                for (const key in resData) {
                    if (key != "id" && key != "store_id" && key != "created_at" && key != "updated_at" && key != "deleted_at" && key != "vendor_id") {
                        temp.push({ title: formattedTitle(key), value: resData?.[key], key })
                    }
                }
                setData(temp)
            }
        }).catch(error => setNoDataFound(true)).finally(() => setloading(false))
    }

    useEffect(() => {
        getAllTransactionDetails()
    }, [])

    return (
        <CommonActionModal
            open={show}
            showCloseIcon
            handleClose={() => setShow(false)}
            title={formattedTitle(params?.transaction_type) || ""}
            content={
                noDataFound ? (
                    <FuseNoDataFound />
                ) : (
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="grid grid-cols-2 gap-20">
                            {data?.map((item, index) => {
                                const date = item?.title == "Date" && dayjs(item?.value)
    
                                return (
                                    <div key={index}>
                                        <Typography className="font-semibold">
                                            {item?.title}
                                        </Typography>
                                        <Typography className="font-medium text-gray-800 mt-5">
                                            {item?.key?.includes("amount") && (
                                                <span> {user?.data?.selected_store?.currency_data?.symbol} </span>
                                            )}
                                            {item?.title == "Date" ? dayjs(date).format("DD-MM-YYYY") : item?.value}
                                            {item?.key?.includes("depreciation") && (
                                                <span> % </span>
                                            )}
                                        </Typography>
                                    </div>
                                )
                            })}
                        </div>
                    )
                )
            }
        />
    )
}

export default OtherLedgerType