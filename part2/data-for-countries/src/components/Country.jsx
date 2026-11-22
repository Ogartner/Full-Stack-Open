const Country = ({ country, weather }) => (
    <div>
        <div>
            <h1>{country.name.common}</h1>
        </div>
        <div>
            <p>Capital {country.capital?.[0] ?? "N/A"}</p>
            <p>Area {country.area}</p>
        </div>
        <div>
            <h2>Languages</h2>
        </div>
        <ul>
            {Object.values(country.languages ?? {}).map((lang) => (
                <li key={lang}>{lang}</li>
            ))}
        </ul>
        <div>
            <img
                src={country.flags.png}
                alt={country.flags.alt || `Flag of ${country.name.common}`}
            />
        </div>
        {weather && (
            <div>
                <h2>Weather in {country.capital?.[0]}</h2>
                <p>Temperature {weather.temp_C} Celsius</p>
                <p>{weather.weatherDesc[0].value}</p>
                <p>Wind {(weather.windspeedKmph / 3.6).toFixed(1)} m/s</p>
            </div>
        )}
    </div>
);

export default Country;
