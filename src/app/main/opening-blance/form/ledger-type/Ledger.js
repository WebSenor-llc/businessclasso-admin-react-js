import { Button, TextField, Typography } from "@mui/material"
import { Controller } from "react-hook-form"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { useState } from "react";
import UpdateBalance from "../update-balance/UpdateBalance";

function Ledger({ t, setValue, item, index, setLoading, control, errors, getOpeningBalanceDetails, hasPermissions }) {
    const [modal, setModal] = useState({ show: false, data: null })

    function handleModalOpen() {
        setModal({ show: true, data: item })
    }

    return (
        <div key={index}>
            <div className="flex items-center gap-5 px-5">
                <Typography className="font-semibold text-lg">
                    {item?.ledger_type}
                </Typography>
            </div>

            <div className="flex items-center gap-5">
                <div className="grid gap-10 lg:grid-cols-2 mt-6 w-full">
                    <Controller
                        name={`opening_balance[${index}].balance`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                onChange={(e) => {
                                    field.onChange(e)
                                    setValue(`opening_balance[${index}].isEdited`, true)
                                }}
                                className="mx-4 mt-8 mb-16"
                                label={t("BALANCE")}
                                type="number"
                                variant="outlined"
                                InputProps={{ readOnly: !item?.isEditable }}
                                error={Boolean(errors?.openeing_balance?.[index]?.balance)}
                                helperText={
                                    errors?.openeing_balance?.[index]?.balance?.message
                                }
                            />
                        )}
                    />
                    <Controller
                        name={`opening_balance[${index}].migration_date`}
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DemoContainer components={["DatePicker", "DatePicker"]}>
                                    <DatePicker
                                        className="w-full"
                                        {...field}
                                        onChange={(e) => {
                                            field.onChange(e)
                                            setValue(`opening_balance[${index}].isEdited`, true)
                                        }}
                                        format="DD-MM-YYYY"
                                        label={t("MIGRATIONDATE")}
                                        disableFuture
                                        readOnly={item?.migration_date}
                                        slotProps={{
                                            textField: {
                                                helperText:
                                                    errors?.openeing_balance?.[index]?.migration_date?.message || "",
                                                error:
                                                    errors?.openeing_balance?.[index]?.migration_date?.message || "",
                                            },
                                        }}
                                    />
                                </DemoContainer>
                            </LocalizationProvider>
                        )}
                    />
                </div>

                {(item?.balance != 0 && hasPermissions) && (
                    <div>
                        <Button
                            className="whitespace-nowrap mx-4 mt-8 mb-16 font-semibold"
                            variant="contained"
                            color="secondary"
                            onClick={handleModalOpen}
                        >
                            {t("EDIT")}
                        </Button>
                    </div>
                )}
            </div>

            {modal.show && (
                <UpdateBalance
                    t={t}
                    item={item}
                    modal={modal}
                    setLoading={setLoading} setModal={setModal}
                    getOpeningBalanceDetails={getOpeningBalanceDetails}
                />
            )}
        </div>
    )
}

export default Ledger
