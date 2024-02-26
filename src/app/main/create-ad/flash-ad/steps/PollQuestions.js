import { Button, TextField } from "@mui/material"
import { Controller, useFieldArray } from "react-hook-form"

function PollQuestions({ t, control, errors }) {
    const { fields, append, remove } = useFieldArray({
        control,
        name: 'answers'
    })

    const handleAddFields = () => {
        append({ option: '' })
    }

    const handleRemove = (index) => {
        remove(index)
    }

    return (
        <div className="mt-6">
            <Controller
                name="question"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16 w-full"
                        label={t("POLLINGTITLE")}
                        type="text"
                        variant="outlined"
                        error={Boolean(errors?.question)}
                        helperText={errors?.question?.message}
                    />
                )}
            />

            {fields?.map((field, index) => {
                return (
                    <div className="flex items-center w-full mt-10 gap-5" key={field?.id}>
                        <Controller
                            name={`answers[${index}].option`}
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    className="w-full"
                                    label={`${t("OPTION")} ${index + 1}`}
                                    type="text"
                                    variant="outlined"
                                    error={Boolean(errors?.answers?.[index]?.option?.message)}
                                    helperText={errors?.answers?.[index]?.option?.message}
                                />
                            )}
                        />

                        {fields?.length != 5 && index + 1 == fields?.length && (
                            <Button
                                className="whitespace-nowrap mx-4 mt-8 mb-16 font-semibold"
                                variant="contained"
                                color="secondary"
                                onClick={handleAddFields}
                            >
                                +
                            </Button>
                        )}

                        {index != 0 && index != 1 && (
                            <Button
                                className="whitespace-nowrap mx-4 mt-8 mb-16 font-semibold"
                                variant="contained"
                                color="error"
                                onClick={() => handleRemove(index)}
                            >
                                -
                            </Button>
                        )}
                    </div>
                )
            })}
        </div>
    )
}

export default PollQuestions