const redis = require("../config/redis");
const fetchData = require("../services/weatherService");
exports.getWheather = (req, res) => {
  const { city } = req.params;
  if (!city) {
    return res.status(401).json({ message: "city is required " });
  }

  try {
    const cachKey = `wheather:${city}`;
    const cached = redis.get("cachKey");
    if (cached) {
      return res.json({ cashed: true, data: JSON.parse(cached) });
    }

    const data = fetchData(city);
    redis.set(cachKey, JSON.stringify(data), { EX: 3600 });
    res.json({ cashed: false, response: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
