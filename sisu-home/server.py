import http.server
import socketserver
import json
import urllib.request
import urllib.parse
import os

PORT = 8080
# Use the same key from your Netlify environment or previous setup
GOOGLE_API_KEY = "AIzaSyDuwcJbp4RsTBBAVT8i6likH18zLQPpkmE"

class SisuAPIHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        content_length = int(self.headers['Content-Length'])
        post_data = self.rfile.read(content_length)
        payload = json.loads(post_data.decode('utf-8'))

        if "/api/solar-estimate" in self.path:
            address = payload.get('address')
            if not address:
                self.send_error_json("Address required")
                return

            try:
                # 1. Geocode
                geo_url = f"https://maps.googleapis.com/maps/api/geocode/json?address={urllib.parse.quote(address)}&key={GOOGLE_API_KEY}"
                with urllib.request.urlopen(geo_url) as response:
                    geo_data = json.loads(response.read().decode())

                if geo_data['status'] != 'OK':
                    self.send_error_json("Address not found")
                    return

                loc = geo_data['results'][0]['geometry']['location']
                lat, lng = loc['lat'], loc['lng']

                # 2. Solar Insights
                solar_url = f"https://solar.googleapis.com/v1/buildingInsights:findClosest?location.latitude={lat}&location.longitude={lng}&requiredQuality=HIGH&key={GOOGLE_API_KEY}"
                with urllib.request.urlopen(solar_url) as response:
                    solar_data = json.loads(response.read().decode())

                self.send_success_json({"data": solar_data, "location": {"lat": lat, "lng": lng}})
            except Exception as e:
                self.send_error_json(str(e))

        elif "/api/solar-layers" in self.path:
            lat = payload.get('lat')
            lng = payload.get('lng')
            
            try:
                layers_url = f"https://solar.googleapis.com/v1/dataLayers:get?location.latitude={lat}&location.longitude={lng}&radiusMeters=50&view=FULL_LAYERS&key={GOOGLE_API_KEY}"
                with urllib.request.urlopen(layers_url) as response:
                    layers_data = json.loads(response.read().decode())

                # Inject Key for frontend
                if 'annualFluxUrl' in layers_data: layers_data['annualFluxUrl'] += f"&key={GOOGLE_API_KEY}"
                if 'maskUrl' in layers_data: layers_data['maskUrl'] += f"&key={GOOGLE_API_KEY}"

                self.send_success_json({"data": layers_data})
            except Exception as e:
                self.send_error_json(str(e))

    def send_success_json(self, data):
        self.send_response(200)
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        response = {"success": True, **data}
        self.wfile.write(json.dumps(response).encode())

    def send_error_json(self, message):
        self.send_response(200) # Keep 200 for frontend hand-off handling
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        response = {"success": False, "error": message}
        self.wfile.write(json.dumps(response).encode())

    # Enable CORS for local testing
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

with socketserver.TCPServer(("", PORT), SisuAPIHandler) as httpd:
    print(f"Sisu Local Proxy running at http://localhost:{PORT}")
    httpd.serve_forever()
