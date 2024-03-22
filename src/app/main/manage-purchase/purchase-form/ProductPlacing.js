import { Controller } from "react-hook-form"
import { Typography, TextField } from "@mui/material"

function ProductPlacing({ t, control, errors }) {
    return (
        <div>
            <Typography className="my-10 font-medium">
                {t("PRODUCTPLACINGPOSITION")}
            </Typography>
            <div className="grid md:grid-cols-3 gap-10 py-10">
                <Controller
                    name={"batch_no"}
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label={t("BATCHNUMBER")}
                            type="text"
                            variant="outlined"
                            error={Boolean(errors?.batch_no)}
                            helperText={errors?.batch_no?.message}
                        />
                    )}
                />

                <Controller
                    name={`floor_no`}
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label={t("FLOORNUMBER")}
                            type="text"
                            variant="outlined"
                            error={Boolean(errors?.floor_no)}
                            helperText={errors?.floor_no?.message}
                        />
                    )}
                />

                <Controller
                    name={`rack_no`}
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label={t("RACKNUMBER")}
                            type="text"
                            variant="outlined"
                            error={Boolean(errors?.rack_no)}
                            helperText={errors?.rack_no?.message}
                        />
                    )}
                />

                <Controller
                    name={`row_no`}
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label={t("ROWNUMBER")}
                            type="text"
                            variant="outlined"
                            error={Boolean(errors?.row_no)}
                            helperText={errors?.row_no?.message}
                        />
                    )}
                />

                <Controller
                    name={`box_no`}
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label={t("BOXNUMBER")}
                            type="text"
                            variant="outlined"
                            error={Boolean(errors?.box_no)}
                            helperText={errors?.box_no?.message}
                        />
                    )}
                />
            </div>
        </div>
    )
}

export default ProductPlacing