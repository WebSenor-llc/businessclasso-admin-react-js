import * as yup from "yup"

export const PrintingRequestSchema = yup.object().shape({
    isUploadSample: yup.boolean(),
    isFinalSample: yup.boolean(),
    status: yup.object({
        id: yup.string().required("Status is required."),
        label: yup.string().required("Status is required.")
    }),
    final_cost: yup.string().when('status',{
        is: (status) => status.label === 'Accept',
            then: () => yup.string().required("Final Cost is required."),
            otherwise:()=>yup.string().nullable()
    }),
    samples: yup.array().when("isUploadSample", {
        is: true,
        then: () => yup.array().min(1, "Please upload sample.")
    }),
    finalSamples: yup.array().when("isFinalSample", {
        is: true,
        then: () => yup.array().min(1, "Please upload final sample.")
    }),
})