import * as yup from "yup"

export const PublishAdDialogSchema = yup.object().shape({
    actionType: yup.string(),
    reason: yup.string().when("actionType", {
        is: "Backout",
        then: () => yup.string().required("Reasong is required.")
    })
})