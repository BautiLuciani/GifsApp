interface Props {
    title: string
    description: string
    isSearching: boolean
    children?: React.ReactNode
}

const Header = ({ title, description, isSearching, children }: Props) => {
    return (
        <header className={`header ${isSearching ? 'header--search' : 'header--idle'}`}>
            <div className="header-content">
                <h1>{title}</h1>
                <p>{description}</p>

                {children}
            </div>
        </header>
    )
}

export default Header