import AllBusinessesList from "./list/AllBusinessesList"

const AllBusinessesConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: "",
            path: '/apps/all-businesses/list',
            element: <AllBusinessesList />
        },
    ]
}

export default AllBusinessesConfig