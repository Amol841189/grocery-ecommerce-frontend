import { useEffect, useState } from "react";
import {
  Navigation,
  Loader2,
  MapPin,
  ChevronDown,
  X,
} from "lucide-react";

import "./HeaderLocation.css";

export default function HeaderLocation() {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  /* =====================================================
     LOAD SAVED LOCATION
  ===================================================== */

  useEffect(() => {
    const savedLocation =
      localStorage.getItem("userLocation");

    if (savedLocation) {
      try {
        setLocation(JSON.parse(savedLocation));
      } catch (error) {
        console.error("Invalid saved location:", error);
        localStorage.removeItem("userLocation");
      }
    }
  }, []);

  /* =====================================================
     GET CURRENT LOCATION
  ===================================================== */

  const getCurrentLocation = () => {
    setLoading(true);

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const {
          latitude,
          longitude,
        } = position.coords;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`
          );

          if (!response.ok) {
            throw new Error(
              "Unable to reverse geocode location"
            );
          }

          const data = await response.json();

          const address = data.address || {};

          const city =
            address.city ||
            address.town ||
            address.village ||
            address.municipality ||
            address.county ||
            "Unknown";

          const pincode =
            address.postcode ||
            "Not available";

          const userLocation = {
            latitude,
            longitude,
            city,
            pincode,
          };

          localStorage.setItem(
            "userLocation",
            JSON.stringify(userLocation)
          );

          setLocation(userLocation);

        } catch (error) {
          console.error(error);

          alert(
            "Location detected but city and pincode could not be found."
          );
        } finally {
          setLoading(false);
        }
      },

      (error) => {
        console.error("Location error:", error);

        setLoading(false);

        if (
          error.code ===
          error.PERMISSION_DENIED
        ) {
          alert("Please allow location permission.");
        } else if (
          error.code ===
          error.POSITION_UNAVAILABLE
        ) {
          alert("Your location is unavailable.");
        } else if (
          error.code ===
          error.TIMEOUT
        ) {
          alert("Location request timed out.");
        }
      },

      {
        enableHighAccuracy: true,
        timeout: 30000,
        maximumAge: 0,
      }
    );
  };

  /* =====================================================
     OPEN LOCATION MODAL
  ===================================================== */

  const handleLocationClick = () => {
    setShowModal((prev) => !prev);
  };

  /* =====================================================
     CLOSE MODAL
  ===================================================== */

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="header-location-wrapper">

      {/* =================================================
          LOCATION BUTTON
      ================================================= */}

      <button
        type="button"
        className="header-location"
        onClick={handleLocationClick}
      >

        <div className="header-location-icon">

          {loading ? (
            <Loader2
              size={19}
              className="location-loader"
            />
          ) : (
            <MapPin size={19} />
          )}

        </div>

        <div className="header-location-info">

          <span className="header-location-label">
            Deliver to
          </span>

          {location ? (
            <div className="header-location-value">

              <strong>
                {location.city}
              </strong>

              <span>
                {location.pincode}
              </span>

            </div>
          ) : (
            <strong className="select-location-text">
              Select Location
            </strong>
          )}

        </div>

        <ChevronDown
          size={17}
          className={`header-location-arrow ${
            showModal ? "rotate" : ""
          }`}
        />

      </button>


      {/* =================================================
          LOCATION MODAL
      ================================================= */}

      {showModal && (
        <div className="location-modal">

          {/* Header */}

          <div className="location-modal-header">

            <div>
              <h3>Select Location</h3>

              <p>
                Choose your delivery location
              </p>
            </div>

            <button
              type="button"
              className="location-close-btn"
              onClick={closeModal}
            >
              <X size={18} />
            </button>

          </div>


          {/* Current Location */}

          {location && (
            <div className="current-location-card">

              <div className="current-location-icon">
                <MapPin size={18} />
              </div>

              <div className="current-location-details">

                <span>
                  Current location
                </span>

                <strong>
                  {location.city}
                </strong>

                <small>
                  PIN: {location.pincode}
                </small>

              </div>

            </div>
          )}


          {/* Use Current Location */}

          <button
            type="button"
            className="use-current-location-btn"
            onClick={getCurrentLocation}
            disabled={loading}
          >

            {loading ? (
              <>
                <Loader2
                  size={18}
                  className="location-loader"
                />

                Detecting location...
              </>
            ) : (
              <>
                <Navigation size={18} />

                Use Current Location
              </>
            )}

          </button>

        </div>
      )}

    </div>
  );
}