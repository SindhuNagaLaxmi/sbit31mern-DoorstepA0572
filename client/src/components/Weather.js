import React from 'react';
import axios from 'axios';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  CircularProgress,
  Container,
} from "@mui/material";

const Weather = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
  
    // Fetch API data using axios
    useEffect(() => {
      axios
        .get("https://api.openweathermap.org/data/3.0/onecall?lat={lat}&lon={lon}&exclude={part}&appid={API key}")
        .then((response) => {
          setData(response.data);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
          setLoading(false);
        });
    }, []);
  
    if (loading) {
      return (
        <Container sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
          <CircularProgress />
        </Container>
      );
    }
  return (
    <div>Weather</div>
  )
}

export default Weather