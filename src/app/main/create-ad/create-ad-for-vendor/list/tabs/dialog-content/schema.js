import * as yup from "yup"

export const PublishAdDialogSchema = yup.object().shape({
    actionType: yup.string(),
    // date: yup.string().when('actionType', {
    //     is: 'Pause',
    //     then: () => yup.string().required("Please select date.")
    // }),
    reason: yup.string().when("actionType", {
        is: "Backout",
        then: () => yup.string().required("Reasong is required.")
    })
})