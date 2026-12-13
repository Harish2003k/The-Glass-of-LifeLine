"""
Helper script to download live open-source Submarine Cable GeoJSON data
from TeleGeography's official GitHub repository into public/data/.
"""
import urllib.request
import os

URLS = {
    "public/data/cables.geojson": "https://raw.githubusercontent.com/telegeography/www.submarinecablemap.com/master/web/public/api/v3/cable/cable-geo.json",
    "public/data/landing_points.geojson": "https://raw.githubusercontent.com/telegeography/www.submarinecablemap.com/master/web/public/api/v3/landing-point/landing-point-geo.json"
}

def download_datasets():
    os.makedirs("public/data", exist_ok=True)
    for filepath, url in URLS.items():
        print(f"Downloading {url} -> {filepath}...")
        try:
            urllib.request.urlretrieve(url, filepath)
            print(f"  [OK] Saved {filepath}")
        except Exception as e:
            print(f"  [WARN] Could not fetch {url}: {e}")

if __name__ == "__main__":
    download_datasets()
