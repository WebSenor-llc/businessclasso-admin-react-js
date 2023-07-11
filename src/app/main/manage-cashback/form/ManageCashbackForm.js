import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { TextFieldFormsy } from "@fuse/core/formsy";
import { useForm } from "@fuse/hooks";
import Formsy from "formsy-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import apiService from "src/app/services/apiService/apiService";

function ManageCashbackForm() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState(null);
    const { cashback_id } = useParams();
    const { form, setForm } = useForm({
        admin_fee: "0",
        customer_commission: "0",
        fee_after_review: "0",
    });

    const getMasterCashback = () => {
        setLoading(true);
        apiService
            .getMasterCashbackById(cashback_id)
            .then((res) => {
                if (res.code === 200) {

                    setForm({
                        admin_fee: res?.data?.admin_fee || "",
                        customer_commission: res?.data?.customer_commission || "",
                        fee_after_review: res?.data?.fee_after_review || "",
                    });
                }
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        if (cashback_id) {
            getMasterCashback();
        }
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        const _form = new FormData();
        for (const value in form) {
            _form.append(value, form[value]);
        }
        if (cashback_id) {
            _form.append("_method", "PUT");
            console.log(cashback_id);
            await apiService
                .updateMasterCashback(cashback_id, _form)
                .then((res) => {
                    if (res.code === 200) {
                        // navigate("/apps/manage-printing/list");
                        dispatch(
                            showMessage({
                                message: "Master cashback updated successfully",
                                variant: "success",
                            })
                        );
                    }
                })
                .catch((error) => {
                    if (code.error === 422) {
                        setErrors(error.errors);
                    }
                })
                .finally(() => setLoading(false));
        }
    };
    const handleNavigateBack = () => {
        navigate(-1)
    }
    return (
        <React.Fragment>
            <FusePageCarded
                classes={{
                    content: "flex",
                    contentCard: "overflow-hidden",
                    header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
                }}
                header={
                    <CommonFormHeader
                        navigateBack={handleNavigateBack}
                        title={"Meta Category"}
                        id={cashback_id}
                        handleSubmit={handleSubmit}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 max-w-3xl">
                            <Formsy
                                onValidSubmit={handleSubmit}
                                className="flex flex-col justify-center w-full"
                            >
                                <div className="grid gap-10 lg:grid-cols-2">

                                    <TextFieldFormsy
                                        label="Admin Fee"
                                        className="mx-4 mt-8 mb-16"
                                        name="admin_fee"
                                        value={form?.admin_fee}
                                        onChange={handleChange}
                                        variant="outlined"
                                        required
                                    />

                                    <TextFieldFormsy
                                        label="Customer Commission"
                                        className="mx-4 mt-8 mb-16"
                                        name="customer_commission"
                                        value={form?.customer_commission}
                                        onChange={handleChange}
                                        variant="outlined"
                                        required
                                    />

                                    <TextFieldFormsy
                                        label="Fee After Review"
                                        className="mx-4 mt-8 mb-16"
                                        name="fee_after_review"
                                        value={form?.fee_after_review}
                                        onChange={handleChange}
                                        variant="outlined"
                                        required
                                    />

                                </div>
                            </Formsy>
                        </div>
                    )
                }
            />
        </React.Fragment>
    );
}

export default ManageCashbackForm;