import FuseLoading from "@fuse/core/FuseLoading"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { useEffect, useState } from "react"
import apiService from "src/app/services/apiService/apiService"
import store from "app/store/index"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import { useNavigate } from "react-router-dom"
import Ledger from "./ledger-type/LedgerType"

function OpeningBalanceForm() {
    const navigate = useNavigate()
    const { user } = store.getState()
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)

    const getOpeningBalanceDetails = () => {
        setLoading(true)
        apiService.getOpeningBalance(user?.data?.selected_store_id).then(res => {
            if (res?.code == 200) {
                const filteredData = res?.data?.filter(item => {
                    if (item?.ledger_type != 'Income' && item?.ledger_type != 'Expenses') {
                        return item
                    }
                })
                setData(filteredData)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        getOpeningBalanceDetails()
    }, [])

    return (
        <FusePageCarded
            header={
                <CommonListHeader title={"Opening Balance"} navigateBack={() => navigate(-1)} />
            }
            content={
                loading ? (
                    <FuseLoading />
                ) : (
                    <div className="p-16 sm:p-24 max-w-4xl min-h-[80vh]">
                        {data?.map((item, index) => (
                            <Ledger
                                item={item}
                                index={index}
                                setData={setData}
                                setLoading={setLoading}
                            />
                        ))}
                    </div>
                )
            }
        />
    )
}

export default OpeningBalanceForm