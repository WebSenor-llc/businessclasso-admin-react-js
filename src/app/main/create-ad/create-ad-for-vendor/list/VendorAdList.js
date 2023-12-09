import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { useState } from "react";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import PublishedAdList from "./tabs/PublishedAdList";
import { Button, Tab, Tabs } from "@mui/material";
import DraftAdList from "./tabs/DrafAdList";
import UnpublishedAdList from "./tabs/UnPublishedAdList";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import { useNavigate } from "react-router-dom";
import PausedAdList from "./tabs/PausedAdList";
import StoppedAdList from "./tabs/StoppedAdList";
import { useSelector } from "react-redux";

function VendorAdList() {
    const navigate = useNavigate()
    const [tabValue, setTabValue] = useState(0);
    const [loading, setLoading] = useState(false)
    const [modalData, setModalData] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [permission, setPermission] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    function handleChangeTab(event, value) {
        setTabValue(value);
    }

    function handleOpenModal(rowData) {
        setModalData(rowData)
        setShowModal(true)
    }

    function handleDuplicateAd() {
        setLoading(true)
        const payload = new FormData()
        payload.append("advertisement_id", modalData?.id)
        apiService.duplicateAdvertisement(payload).then(res => {
            if (res?.code == 200) {
                navigate(`/apps/create-ad-for-admin/form/${res?.data}`)
                store.dispatch(
                    showMessage({ message: res?.message, variant: 'success' })
                )
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <FusePageCarded
            classes={{
                content: "flex",
                contentCard: "overflow-hidden",
                header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
            }}
            header={
                <CommonListHeader
                    title={"Partner Advertisements"}
                    action="/apps/create-ad-for-partner/form"
                    navigateBack={() => navigate(-1)}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'partner_advertisement_create'}
                />
            }
            content={
                <div>
                    <CommonActionModal
                        open={showModal}
                        onClose={() => setShowModal(false)}
                        title={"Repeat Advertisement"}
                        content={"Are you sure you want to repeat this Advertisement?"}
                        actions={
                            <>
                                <Button
                                    variant="contained"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    onClick={handleDuplicateAd}
                                    disabled={loading ? true : false}
                                >
                                    Yes
                                </Button>
                            </>
                        }
                    />

                    <Tabs
                        value={tabValue}
                        onChange={handleChangeTab}
                        indicatorColor="secondary"
                        textColor="secondary"
                        variant="scrollable"
                        scrollButtons="auto"
                        classes={{ root: "w-full h-64 border-b-1" }}
                    >
                        <Tab
                            className="h-64"
                            label="Published Ad"
                        />
                        <Tab
                            className="h-64"
                            label="Draft Ad"
                        />
                        <Tab
                            className="h-64"
                            label="Paused Ad"
                        />
                        <Tab
                            className="h-64"
                            label="Stopped Ad"
                        />
                    </Tabs>
                    <div className="px-6">
                        {tabValue == 0 && (
                            <PublishedAdList
                                setTabValue={setTabValue}
                                handleDuplicateAd={handleOpenModal}
                            />
                        )}

                        {tabValue == 1 && (
                            <DraftAdList
                                handleDuplicateAd={handleOpenModal}
                            />
                        )}

                        {tabValue == 2 && (
                            <PausedAdList setTabValue={setTabValue} />
                        )}

                        {tabValue == 3 && (
                            <StoppedAdList />
                        )}
                    </div>
                </div>
            }
        />
    );
}

export default VendorAdList;
