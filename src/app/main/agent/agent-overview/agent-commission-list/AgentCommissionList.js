import { Card, AppBar, Typography, CardContent, Toolbar } from "@mui/material"
import ListTable from "app/shared-components/table/ListTable"
import { useState } from "react";

const cols = [
    {
        id: "created_at",
        label: "Date",
        align: "left",
        disablePadding: false,
        sort: false,
        showInFilter: true,
    },
    {
        id: "reference_user.name",
        label: "Reference User",
        align: "left",
        disablePadding: false,
        sort: false,
        showInFilter: true,
    },
    {
        id: "advertisement.campaign_name",
        label: "Campaign Name",
        align: "left",
        disablePadding: false,
        sort: false,
        showInFilter: true,
    },
    {
        id: "amount",
        label: "Amount",
        align: "left",
        disablePadding: false,
        sort: false,
        showInFilter: true,
    },
    {
        id: "remark",
        label: "Remark",
        align: "left",
        disablePadding: false,
        sort: false,
        showInFilter: true,
    },
]

function AgentCommissionList({ promter_id }) {
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    return (
        <Card className="w-full mb-16 rounded-8 ">
            <AppBar position="static" elevation={0} className="bg-primary-color">
                <Toolbar className="px-8">
                    <Typography variant="subtitle1" color="inherit" className="flex-1 px-12 text-xl font-semibold">
                        Promoter Commission
                    </Typography>
                </Toolbar>
            </AppBar>
            <CardContent>
                <ListTable
                    propsFilter={true}
                    cols={cols}
                    isCheckbox={false}
                    onGetTableData={onGetTableData}
                    resource={"promoter-commission?id=" + promter_id}
                />
            </CardContent>
        </Card>
    )
}

export default AgentCommissionList