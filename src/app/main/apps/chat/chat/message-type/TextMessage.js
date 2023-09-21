
function TextMessage({ data }) {
    return (
        <div className="leading-tight whitespace-pre-wrap px-12">{data?.message}</div>
    )
}

export default TextMessage