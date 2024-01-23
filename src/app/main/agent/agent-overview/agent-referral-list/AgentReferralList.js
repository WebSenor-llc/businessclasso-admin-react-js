import { Card, AppBar, Typography, CardContent, Toolbar } from "@mui/material"
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";

const cols = [
    {
        id: "name",
        label: "Name",
        align: "left",
        disablePadding: false,
        sort: false,
        showInFilter: true,
    },
    {
        id: "email",
        label: "Email",
        align: "left",
        disablePadding: false,
        sort: false,
        showInFilter: true,
    },
    {
        id: "username",
        label: "Username",
        align: "left",
        disablePadding: false,
        sort: false,
        showInFilter: true,
    },
    {
        id: "status",
        label: "Status",
        align: "left",
        disablePadding: false,
        sort: false,
        showInFilter: true,
    },
    {
        id: "created_at",
        label: "Date",
        align: "left",
        disablePadding: false,
        sort: false,
        showInFilter: true,
    },   
]

function AgentReferralList({ promter_id }) {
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
                        Promoter Referrals
                    </Typography>
                </Toolbar>
            </AppBar>
            <CardContent>
                <ListTable
                    propsFilter={true}
                    cols={cols}
                    isCheckbox={false}
                    onGetTableData={onGetTableData}
                    resource={"promoter-referral/" + promter_id}
                />
            </CardContent>
        </Card>
    )
}

export default AgentReferralList