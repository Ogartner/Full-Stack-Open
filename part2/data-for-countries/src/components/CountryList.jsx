const CountryList = ({ countries, showCountryData }) => (
    <ul>
        {countries.map((country) => (
            <li key={country.cca3}>
                {country.name.common}{" "}
                <button onClick={() => showCountryData(country.cca3)}>
                    Show
                </button>
            </li>
        ))}
    </ul>
);

export default CountryList;
