import { useEffect, useState } from "react"
import { LinearProgress, Box, Card, CardContent, Typography } from "@mui/material"
import apiService from "src/app/services/apiService/apiService"

function PollAnalytics({ id, t }) {
    const [staticalData, setStaticalData] = useState([])

    function getStaticalData() {
        apiService.pollsStaticalData(id).then(res => {
            if (res?.code == 200 && res?.data) {
                const temp = []
                const totalVotes = Number(res?.data?.allCount)
                for (const key in res?.data) {
                    if (key != "allCount") {
                        const vote = Number(res?.data?.[key])
                        const percentage = ((vote / totalVotes) * 100)
                        temp.push({
                            title: key,
                            vote: vote,
                            percentage: parseInt(percentage)
                        })
                    }
                }
                setStaticalData(temp)
            }
        }).catch(error => console.log(error))
    }

    useEffect(() => {
        getStaticalData()
    }, [])

    const VoteResult = ({ title, percentage, votes }) => {
        return (
            <div className="mb-20">
                <Box display="flex" alignItems="center" justifyContent="space-between" marginBottom={1}>
                    <Typography className="font-medium" variant="body1">
                        {title} ({votes} {t("votes")})
                    </Typography>
                    <Typography className="font-semibold" variant="body1">
                        {percentage}%
                    </Typography>
                </Box>
                <LinearProgress
                    value={percentage}
                    variant="determinate"
                    sx={{
                        "& .MuiLinearProgress-bar": {
                            backgroundColor: percentage < 30 ? 'red' : percentage >= 50 && percentage <= 80 ? 'blue' : 'green',
                        }
                    }}
                />
            </div>
        );
    };

    return (
        <Card className="p-10 my-20">
            <CardContent>
                <Typography variant="h6" gutterBottom>
                    {t("Votes")}
                </Typography>
                <div className="grid md:grid-cols-2 gap-20">
                    {staticalData?.map((item, index) => (
                        <VoteResult
                            key={index}
                            votes={item?.vote}
                            title={item?.title}
                            percentage={item?.percentage}
                        />
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}

export default PollAnalytics