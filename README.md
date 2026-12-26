# Saudi GIS Explorer 🗺️

**مستكشف نظم المعلومات الجغرافية للمدن السعودية** — an interactive web GIS application for exploring Saudi cities on a live map, with search, filtering, and a great-circle distance calculator.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?logo=leaflet&logoColor=white)

## ✨ Features

- **Interactive map** powered by [Leaflet](https://leafletjs.com/) and OpenStreetMap tiles
- **16 Saudi cities** with Arabic/English names, regions, categories, and coordinates (WGS84)
- **Live search** by city name (Arabic or English) or region
- **Filters** by administrative region and city category (capital, coastal, heritage, mountain)
- **Distance calculator** between any two cities using the Haversine formula
- **Responsive RTL Arabic interface** with a dark, modern dashboard design
- Click a city in the list to fly to it on the map and open its info popup

## 🛠️ Tech Stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 (Grid, Flexbox, custom properties) |
| Logic | Vanilla JavaScript (ES6+) |
| Mapping | Leaflet.js + OpenStreetMap |

No build step or dependencies to install — it runs entirely in the browser.

## 🚀 Getting Started

```bash
git clone https://github.com/kalsady839-gif/saudi-gis-explorer.git
cd saudi-gis-explorer
```

Then open `index.html` in your browser, or serve it locally:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## 📁 Project Structure

```
saudi-gis-explorer/
├── index.html    # Page layout and UI structure
├── styles.css    # Dashboard styling (dark theme, RTL)
├── data.js       # City dataset (names, regions, coordinates)
├── app.js        # Map logic, search, filters, distance calculator
├── README.md
└── LICENSE
```

## 🧭 How It Works

1. `data.js` holds the city dataset as structured objects with latitude/longitude.
2. `app.js` renders a Leaflet marker for each city and builds the sidebar list.
3. Search and filter controls re-render markers and results in real time.
4. Distances are computed with the Haversine formula for great-circle distance on Earth.

## 📌 Notes

City coordinates are approximate city-center locations, and descriptions are sample data for learning and demonstration in Geographic Information Systems (GIS).

## 👤 Author

**Khaled Alsaadi** — Geographic Information Systems student, Taibah University.

- GitHub: [@kalsady839-gif](https://github.com/kalsady839-gif)

## 📄 License

This project is licensed under the [MIT License](LICENSE).
