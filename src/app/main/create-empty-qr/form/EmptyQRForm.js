import FuseLoading from "@fuse/core/FuseLoading";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { TextField } from "@mui/material";
import { useState } from "react"
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup"
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";

const schema = yup.object().shape({
    total_qr: yup.string().required("Number of QR is required.")
        .test('is-not-zero', "Number of QR should greater than zero.",
            value => value != '0'
        )
})

function EmptyQRForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false);
    const { handleSubmit, control, formState: { errors } }
        = useForm({
            mode: 'onChange',
            resolver: yupResolver(schema)
        })

    const onSubmit = (data) => {
        setLoading(true)
        apiService.createQr(data).then(res => {
            if (res?.code == 200) {
                store.dispatch(
                    showMessage({ message: 'QR created successfully', variant: 'success' })
                )
                navigate('/apps/create-empty-qr/list')
            }
        })
            .catch(error => console.log(error))
            .finally(() => setLoading(false))
    }

    return noDataFound ? (
        <FuseNoDataFound title="Data" />
    ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
            <FusePageCarded
                classes={{
                    content: "flex",
                    contentCard: "overflow-hidden",
                    header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
                }}
                header={
                    <CommonFormHeader
                        redirectUrl={"/apps/create-empty-qr/list"}
                        title={"Empty QR"}
                        id={id}
                        loading={loading}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 max-w-3xl">
                            <Controller
                                name="total_qr"
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        className="mx-4 mt-8 mb-16 w-full"
                                        type="number"
                                        name="total_qr"
                                        label="Number of QR"
                                        error={errors?.total_qr?.message || ""}
                                        helperText={errors?.total_qr?.message || ""}
                                    />
                                )}
                            />
                        </div>
                    )
                }
            />
        </form>
    )
}

export default EmptyQRForm
