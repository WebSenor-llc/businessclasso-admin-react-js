import AdReport from "./report/AdReport"

const AdReportConfig = {
    settings: {
        config: {
            layout: {}
        }
    },

    routes: [
        {
            path: '/apps/advertisement/report/:id',
            element: <AdReport />
        }
    ]
}

export default AdReportConfig