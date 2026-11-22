import { useEffect, useState } from "react";
import countryService from "./services/countryServices";
import weatherService from "./services/weatherService";
import Country from "./components/Country";
import CountryList from "./components/CountryList";

function App() {
    const [countries, setCountries] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [weather, setWeather] = useState(null);

    const matches = countries.filter((country) =>
        country.name.common.toLowerCase().includes(search.toLowerCase()),
    );

    const activeCountry =
        selectedCountry || (matches.length === 1 ? matches[0] : null);
    const capital = activeCountry?.capital?.[0];

    useEffect(() => {
        countryService.getCountries().then((initialCountries) => {
            setCountries(initialCountries);
        });
    }, []);

    useEffect(() => {
        if (!capital) {
            setWeather(null);
            return;
        }

        setWeather(null);
        weatherService.getWeather(capital).then((data) => {
            setWeather(data.current_condition[0]);
        });
    }, [capital]);

    const handleSearch = (event) => {
        setSearch(event.target.value);
        setSelectedCountry(null);
    };

    const showCountryData = (id) => {
        const showCountry = countries.find((country) => country.cca3 === id);
        setSelectedCountry(showCountry);
    };

    const renderContent = () => {
        if (activeCountry)
            return <Country country={activeCountry} weather={weather} />;
        if (!search) return null;
        if (matches.length > 10)
            return <p>Too many matches, specify another filter</p>;
        return (
            <CountryList
                countries={matches}
                showCountryData={showCountryData}
            />
        );
    };

    return (
        <div>
            <div>
                <p>find countries:</p>{" "}
                <input value={search} onChange={handleSearch} />
            </div>
            <div>{renderContent()}</div>
        </div>
    );
}

export default App;
