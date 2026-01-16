function initMap() {
  const centerLocation = { lat: 8.5241, lng: 76.9366 };

  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 12,
    center: centerLocation,
  });

  const accidentZones = [
    { lat: 8.5248, lng: 76.9360, risk: "High" },
    { lat: 8.5215, lng: 76.9388, risk: "High" },
    { lat: 8.5287, lng: 76.9452, risk: "Medium" },
    { lat: 8.5159, lng: 76.9532, risk: "Medium" },
    { lat: 8.5396, lng: 76.8849, risk: "Low" },
    { lat: 8.5004, lng: 76.9500, risk: "Low" }
  ];

  accidentZones.forEach(zone => {
    let color, radius;

    if (zone.risk === "High") {
      color = "red"; radius = 800;
    } else if (zone.risk === "Medium") {
      color = "orange"; radius = 600;
    } else {
      color = "green"; radius = 400;
    }

    new google.maps.Circle({
      strokeColor: color,
      strokeOpacity: 0.8,
      strokeWeight: 2,
      fillColor: color,
      fillOpacity: 0.35,
      map,
      center: { lat: zone.lat, lng: zone.lng },
      radius
    });
  });

  const legend = document.createElement("div");
  legend.className = "legend";
  legend.innerHTML = `
    <b>Risk Zones</b><br><br>
    <span class="dot high"></span> High Risk<br>
    <span class="dot medium"></span> Medium Risk<br>
    <span class="dot low"></span> Low Risk
  `;

  map.controls[google.maps.ControlPosition.RIGHT_BOTTOM].push(legend);
}
