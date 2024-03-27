import { useEffect, useState } from "react";
import { Button } from "@mui/material"
import { useTranslation } from "react-i18next";
import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";
import AdvanceFilter from "../../customers/list/AdvanceFilters";

const cols = [
    {
        id: 'business_name',
        align: 'left',
        disablePadding: false,
        label: 'Business Name',
        sort: false,
        showInFilter: true,
    },
    {
        id: 'business_type.name',
        align: 'left',
        disablePadding: false,
        label: 'Business Type',
        sort: false,
        showInFilter: true,
    },
    {
        id: 'vendor.mobile',
        align: 'left',
        disablePadding: false,
        label: 'Business Mobile',
        sort: false,
        showInFilter: true,
    },
    {
        id: 'created_at',
        align: 'left',
        disablePadding: false,
        label: 'Created On',
        sort: false,
        showInFilter: true,
    },
    {
        id: 'action',
        align: 'left',
        disablePadding: false,
        label: 'Action',
        sort: false,
        isAction: true,
        showInFilter: false,
    },
]

function AllBusinessesList() {
    const { t } = useTranslation("all-businesses")
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const [metaData, setMetaData] = useState({})
    const [finalFilters, setFinalFilters] = useState({});
    const [showAdvFilter, setShowAdvFilter] = useState(false);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    useEffect(() => {
        apiService.getMetaCategory('custom').then(res => {
            if (res.code === 200) {
                let temp = {};
                res?.data?.data?.map(({ type, childrens }) => {
                    temp[`${type}`] = childrens.map(({ id, name }) => ({ id: id, label: name }))
                })
                setMetaData(temp);
            }
        }).catch(er => console.log(er))
    }, [])

    return (
        <div className={`grid ${showAdvFilter ? "sm:grid-cols-4" : ""}  grid-cols-1 gap-20`}>
            <div className="col-span-3">
                <FusePageCarded
                    classes={{
                        content: "flex",
                        contentCard: "overflow-hidden",
                        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
                    }}
                    header={
                        <CommonListHeader
                            title={t("ALLBUSINESSES")}
                            navigateBack={() => navigate(-1)}
                        />
                    }
                    content={
                        <div className="px-6">
                            <div className="flex justify-end my-10">
                                <Button
                                    className="rounded-md w-144"
                                    style={{ background: "#134697" }}
                                    onClick={() => setShowAdvFilter(!showAdvFilter)}
                                >
                                    Advance Filters
                                </Button>
                            </div>

                            <ListTable
                                advanceFilterApplied={JSON.stringify(finalFilters) !== "{}"}
                                finalFilters={finalFilters}
                                propsFilter
                                isCheckbox={false}
                                cols={cols}
                                onGetTableData={onGetTableData}
                                resource={"all-store-list"}
                                downloadStoreQR={true}
                            />

                        </div>
                    }
                />
            </div>
            {showAdvFilter && (
                <div className="w-[20%] fixed right-[2rem] h-full flex items-center ">
                    <AdvanceFilter isBusinessName={true} data={metaData} setShowFilter={() => setShowAdvFilter(false)} view={['type_of_ownership', 'type_of_registered_ownership', 'business_category', 'business_nature', 'business_type', 'business_work_category', 'monthly_turnover', 'interest']} setFinalFilters={setFinalFilters} />
                </div>
            )}
        </div>
    )
}

export default AllBusinessesList