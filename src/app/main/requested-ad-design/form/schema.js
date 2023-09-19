import * as yup from "yup"

export const schema = yup.object().shape({
    isInProcess: yup.boolean(),
    status: yup.object({
        id: yup.string().required("Status is required."),
        label: yup.string().required("Status is required.")
    }),
    final_cost: yup.string().required("Final Cost is required."),
    sampleBanners: yup.array().when("isInProcess", {
        is: true,
        then: () => yup.array().min(1, "Please upload sample banners.")
    })
})
