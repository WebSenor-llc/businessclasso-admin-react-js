import PrintingRequestList from "./list/PrintingRequestList";
import PrintingRequestView from "./view/PrintingRequestView";

const PrintingRequestConfig = {
    settings: {
        layout: {
            config: {},
        },
    },

    routes: [
        {
            path: "/apps/printing-request/list",
            element: <PrintingRequestList />,
        },
        {
            path: "/apps/printing-request/view/:request_id",
            element: <PrintingRequestView />,
        },
    ],
};

export default PrintingRequestConfig;