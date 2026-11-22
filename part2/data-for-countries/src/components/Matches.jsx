const Matches = ({ countries, search }) => {
    if (!search) return null;
    if (!countries) return <p>Too many matches, specify another filter</p>;
    if (countries.length === 1) {
        const country = countries[0];

        return (
            <div>
                <div>
                    <h1>{country.name.common}</h1>
                </div>
                <div>
                    <p>Capital {country.capital}</p>
                    <p>Area {country.area}</p>
                </div>
                <div>
                    <h2>Languages</h2>
                </div>
                <div>
                    {Object.values(country.languages).map((lang) => (
                        <li key={lang}>{lang}</li>
                    ))}
                </div>
                <div>
                    <img src={country.flags.png} />
                </div>
            </div>
        );
    }
    return (
        <ul>
            {countries.map((country) => (
                <li key={country.cca3}>{country.name.common}</li>
            ))}
        </ul>
    );
};

export default Matches;
