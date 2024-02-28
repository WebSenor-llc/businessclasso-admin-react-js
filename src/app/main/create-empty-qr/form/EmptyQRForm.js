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
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination";
import { saveAs } from 'file-saver';
import { useTranslation } from "react-i18next";
const schema = yup.object().shape({
    /* agent: yup.object({
        id: yup.string().required("Agent is required."),
        label: yup.string().required("Agent is required.")
    }), */
    total_qr: yup.string().required("Number of QR is required.")
        .test('is-not-zero', "Number of QR should greater than zero.",
            value => value != '0'
        )
})

function EmptyQRForm() {
    const { t } = useTranslation("empty-qr")
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [noDataFound, setNoDataFound] = useState(false);
    const { handleSubmit, control, formState: { errors } }
        = useForm({
            mode: 'onChange',
            resolver: yupResolver(schema),
            defaultValues: { agent: { id: '', label: '' } },
        })
        const handleKeyPress = (event) => {
            if (event.key === '-' || event.key === 'e' || event.key === 'E') {
              event.preventDefault();
            }
          };
        
        
    const onSubmit = (data) => {
        setLoading(true)
        const _payload=new FormData();
        _payload.append('total_qr',Number(data?.total_qr));
        if(data?.agent?.id!==""){
            _payload.append('promoter_id',data?.agent?.id)
        }
        apiService.createQr(_payload).then(res => {
            if (res?.code == 200) {
                store.dispatch(
                    showMessage({ message: 'QR created successfully', variant: 'success' })
                )
                // window.open(res?.data?.data?.pdf,'_blank')
                /* fetch('https://cors-anywhere.herokuapp.com/' + res?.data?.data?.pdf, {
                    method: 'GET',
                    headers: {
                    'Content-Type': 'application/pdf',
                    },
                })
                    .then(response => response.blob())
                    .then(blob => {
                    const url = window.URL.createObjectURL(new Blob([blob]));

                    const link = document.createElement('a');
                    link.href = url;
                    link.download = 'emptyQR.pdf';

                    document.body.appendChild(link);

                    link.click();

                    link.parentNode.removeChild(link);
                    }); */
                /* var pdf = res?.data?.data?.pdf;
               
                 const link = document.createElement('a');
                link.download = 'Example-PDF-File';
            
                link.href = pdf;
            
                link.click(); */
                 navigate('/apps/create-empty-qr/list')
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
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
                        disabled={Boolean(loading)}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 max-w-3xl">
                            <div className="grid gap-20">
                                <Controller
                                    name="agent"
                                    defaultValue=""
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <DropdownPagination
                                            label={t("PROMOTER")}
                                            onChange={(event, item) => {
                                                onChange(item);
                                            }}
                                            value={value}
                                            resource="promoter-list"
                                            errors={Boolean(errors?.agent?.id)}
                                            helperText={errors?.agent?.id?.message}
                                        />
                                    )}
                                />

                                <Controller
                                    name="total_qr"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            type="number"
                                            name="total_qr"
                                            InputProps={{
                                                inputProps: {
                                                  min: 0,
                                                  inputMode: 'numeric',
                                                },
                                                onKeyPress: handleKeyPress,
                                              }}
                                            label={t("NOOFQR")}
                                            error={errors?.total_qr?.message || ""}
                                            helperText={errors?.total_qr?.message || ""}
                                        />
                                    )}
                                />
                            </div>
                        </div>
                    )
                }
            />
        </form>
    )
}

export default EmptyQRForm
