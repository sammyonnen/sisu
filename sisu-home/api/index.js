const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY || 'AIzaSyDuwcJbp4RsTBBAVT8i6likH18zLQPpkmE';

export default async function handler(req, res) {
  // Only allow POST for API logic
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  const payload = req.body || {};
  const url = req.url;

  // Route 1: Solar Estimate (Geocoding + Insights)
  if (url.includes('solar-estimate')) {
    const { address } = payload;
    if (!address) return res.status(400).json({ success: false, error: "Address required" });

    try {
      // Step 1: Geocoding
      const geoRes = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${GOOGLE_API_KEY}`);
      const geoData = await geoRes.json();

      if (geoData.status !== 'OK' || !geoData.results.length) {
        return res.status(404).json({ success: false, error: "Address not found" });
      }

      const { lat, lng } = geoData.results[0].geometry.location;

      // Step 2: Solar Insights
      const solarRes = await fetch(`https://solar.googleapis.com/v1/buildingInsights:findClosest?location.latitude=${lat}&location.longitude=${lng}&requiredQuality=HIGH&key=${GOOGLE_API_KEY}`);
      if (!solarRes.ok) throw new Error("Solar API Error");
      const solarData = await solarRes.json();

      return res.status(200).json({ success: true, data: solarData, location: { lat, lng } });
    } catch (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
  }

  // Route 2: Solar Layers (Bounding Boxes + Raster URLs)
  if (url.includes('solar-layers')) {
    const { lat, lng } = payload;
    if (!lat || !lng) return res.status(400).json({ success: false, error: "Coordinates required" });

    try {
      const layersUrl = `https://solar.googleapis.com/v1/dataLayers:get?location.latitude=${lat}&location.longitude=${lng}&radiusMeters=50&view=FULL_LAYERS&key=${GOOGLE_API_KEY}`;
      const layersRes = await fetch(layersUrl);
      if (!layersRes.ok) throw new Error("DataLayers API Error");
      const layersData = await layersRes.json();

      // Inject API Key into temporary raster URLs for frontend access
      if (layersData.annualFluxUrl) layersData.annualFluxUrl += `&key=${GOOGLE_API_KEY}`;
      if (layersData.maskUrl) layersData.maskUrl += `&key=${GOOGLE_API_KEY}`;

      return res.status(200).json({ success: true, data: layersData });
    } catch (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
  }

  return res.status(404).json({ success: false, error: "Route not found" });
}
