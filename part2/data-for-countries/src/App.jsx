import { useEffect, useState } from "react";
import countryService from "./services/countryServices";
import Country from "./components/Country";
import Matches from "./components/Matches";

function App() {
    const [countries, setCountries] = useState([]);
    const [search, setSearch] = useState("");
    const matches = countries.filter((country) =>
        country.name.common.toLowerCase().includes(search.toLowerCase()),
    );
    let filteredMatches;
    if (matches.length > 10) {
        filteredMatches = null;
    } else {
        filteredMatches = matches;
    }

    useEffect(() => {
        countryService.get().then((initialCountries) => {
            setCountries(initialCountries);
        });
    }, []);

    const handleSearch = (event) => {
        setSearch(event.target.value);
    };

    return (
        <div>
            <div>
                <p>find countries:</p>{" "}
                <input value={search} onChange={handleSearch} />
            </div>
            <div>
                <Matches countries={filteredMatches} search={search} />
            </div>
        </div>
    );
}

export default App;
