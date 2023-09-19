
function TextMessage({ data }) {
    return (
        <div className="leading-tight whitespace-pre-wrap">{data?.message}</div>
    )
}

export default TextMessage