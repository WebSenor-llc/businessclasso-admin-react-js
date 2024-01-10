import isValidUsername from "src/utils/isValidUsername"
import * as yup from "yup"

export const CreateFlashAdSchema = yup.object().shape({
    isVote: yup.boolean(),
    ad_type: yup.object().shape({
        id: yup.string().required("Ad Type is required."),
        label: yup.string().required("Ad Type is required."),
    }),
    start_date: yup.string().required("Start Date is required."),
    campaign_name: yup.string().required("Capmaign name is required.")
        .test("isValid", "This is a registered title. You can't use it.", function (value) {
            return isValidUsername(value)
        }),
    banners: yup
        .array()
        .min(1, "Banner is required.")
        .max(3, "Banners should not greater than 3."),
    selected_locations: yup
        .array().min(1, "Location is required."),
    question: yup.string().when("isVote", {
        is: true,
        then: () => yup.string().required("Poll question is required.")
    }),
    answers: yup.array().when("isVote", {
        is: true,
        then: () => yup.array().of(
            yup.object().shape({
                option: yup.string().required("Option is required.")
            })
        )
    })
})