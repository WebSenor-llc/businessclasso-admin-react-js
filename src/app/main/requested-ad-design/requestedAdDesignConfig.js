import RequestedAdDesignForm from "./form/RequestedAdDesignForm"
import RequestedAdDesignList from "./list/RequestedAdDesignList"

const RequestedAdDesignConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            path: '/apps/requested-ad-design/list',
            element: <RequestedAdDesignList />
        },
        {
            path: '/apps/requested-ad-design/form/:id',
            element: <RequestedAdDesignForm />
        }
    ]
}

export default RequestedAdDesignConfig