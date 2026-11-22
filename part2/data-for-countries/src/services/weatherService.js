import axios from "axios";

const getWeather = (capital) => {
    const request = axios.get(
        `https://wttr.in/${encodeURIComponent(capital)}?format=j1`,
    );
    return request.then((response) => response.data);
};

export default { getWeather };
