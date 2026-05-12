import { ref } from "vue";
import axios from "axios";

export const weatherData = ref<any | null>(null);
export const error = ref("");

export const fetchWeather = async () => {
  try {
    const response = await axios.get(
      "https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m",
    );
    console.log("Open-Meteo response:", response);

    if (!response.data || !response.data.hourly) {
      error.value = "Field 'hourly' tidak ditemukan pada respons API.";
      weatherData.value = response.data;
      return;
    }

    weatherData.value = response.data;
  } catch (err) {
    console.error("Error fetching weather data:", err);
    error.value = "Gagal mengambil data cuaca. Cek koneksi atau API.";
  }
};
