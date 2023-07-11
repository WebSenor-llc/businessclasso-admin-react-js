import PrintingRequestList from "./list/PrintingRequestList";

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
    ],
};

export default PrintingRequestConfig;