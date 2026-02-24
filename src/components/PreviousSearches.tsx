interface Props {
    searches: string[]
    onLabelClicked: (term: string) => void
}

const PreviousSearches = ({ searches, onLabelClicked }: Props) => {
    return (
        <div className="previous-searches">
            <ul className="previous-searches-list">
                {searches.map(search => (
                    <li key={search} onClick={() => onLabelClicked(search)}>
                        {search}
                    </li>
                ))}
            </ul>
        </div>

    )
}

export default PreviousSearches