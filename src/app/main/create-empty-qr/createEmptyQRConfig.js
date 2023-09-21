import EmptyQRForm from "./form/EmptyQRForm"
import EmptyQRList from "./list/EmptyQRList"

const CreateEmptyQRConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    routes: [
        {
            path: '/apps/create-empty-qr/list',
            element: <EmptyQRList />
        },
        {
            path: '/apps/create-empty-qr/form',
            element: <EmptyQRForm />
        },
    ]
}

export default CreateEmptyQRConfig