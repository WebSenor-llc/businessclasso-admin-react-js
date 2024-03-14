import AllBusinessesList from "./list/AllBusinessesList"
import en from "./i18n/en"
import hi from "./i18n/hi"
import i18n from "src/i18n"

i18n.addResourceBundle("en", "all-businesses", en)
i18n.addResourceBundle("tr", "all-businesses", hi)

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