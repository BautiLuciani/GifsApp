import { useState } from "react";

interface Props {
    onQuery: (query: string) => void;
    placeholder: string;
    buttonName: string;
}

const SearchBar = ({onQuery ,placeholder, buttonName}: Props) => {

    const [query, setQuery] = useState("")

    const handleSearch = () => {
        onQuery(query);
        setQuery("")
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if(event.key == "Enter"){
            handleSearch()
        }
    }

    return (
        <div className="search-container">
            <input 
                type="text" 
                placeholder={placeholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
            />
            <button onClick={handleSearch}>{buttonName}</button>
        </div>
    )
}

export default SearchBar