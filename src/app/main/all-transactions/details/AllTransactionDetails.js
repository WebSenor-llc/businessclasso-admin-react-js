import store from "app/store/index"
import { useEffect, useState } from "react"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { useNavigate, useParams } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import FuseLoading from "@fuse/core/FuseLoading"
import apiService from "src/app/services/apiService/apiService"
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound"
import formattedTitle from "src/utils/formattedTitle"
import PurchaseAndPurchseRerturn from "./PurchaseAndPurchseRerturn"
import SaleAndSaleReturn from "./SaleAndSaleReturn"
import { useTranslation } from "react-i18next"

function AllTransactionDetails() {
    const { t } = useTranslation("all-transaction")
    const navigate = useNavigate()
    const { user } = store.getState()
    const [data, setData] = useState(null)
    const [loading, setloading] = useState(false)
    const [noDataFound, setNoDataFound] = useState(false)
    const { transaction_id, transaction_type } = useParams()

    function getAllTransactionDetails() {
        setloading(true)
        const query = `?transaction_id=${transaction_id}&transaction_type=${transaction_type}`
        apiService.getAllTransactionDetails(query).then(res => {
            if (res?.code == 200) {
                if (!res?.data) {
                    setNoDataFound(true)
                } else {
                    setData(res?.data)
                }
            }
        }).catch(error => console.log(error)).finally(() => setloading(false))
    }

    useEffect(() => {
        if (transaction_id) {
            getAllTransactionDetails()
        }
    }, [])

    return (
        <FusePageCarded
            classes={{
                content: "flex",
                contentCard: "overflow-hidden",
                header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
            }}
            header={
                <CommonListHeader
                    title={(formattedTitle(transaction_type) || t("ALLTRANSACTION")) + " " + t("DETAILS")}
                    navigateBack={() => navigate(-1)}
                />
            }
            content={
                noDataFound ? (
                    <FuseNoDataFound />
                ) : (
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div>
                            {(transaction_type == "purchase_return" || transaction_type == "purchase") && data?.purchaseitem?.length > 0 && (
                                <PurchaseAndPurchseRerturn t={t} user={user} data={data} />
                            )}
                            {(transaction_type == "sales" || transaction_type == "sales_return") && data?.saleitem?.length > 0 && (
                                <SaleAndSaleReturn t={t} user={user} data={data} />
                            )}
                        </div>
                    )
                )
            }
        />
    )
}

export default AllTransactionDetails