const axios = require("axios");

exports.fetchData = async (city) => {
  const url = process.env.WEATHER_BASE_URL;
  const appApi = process.env.WEATHER_API_KEY;
  const res = await axios.get(url, {
    params: {
      q: city,
      appid: appApi,
      units: metric,
    },
  });
  return res.data;
};
