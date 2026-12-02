import {
  X,
  MapPin,
  Check,
  Plus,
  Home,
  Briefcase,
  MapPinned,
} from "lucide-react";

import "./AddressModal.css";

export default function AddressModal({
  open,
  addresses = [],
  selectedAddress,
  onClose,
  onSelectAddress,
  onAddAddress,
}) {
  if (!open) {
    return null;
  }

  // =====================================================
  // ADDRESS TYPE ICON
  // =====================================================

  function getAddressIcon(type) {
    switch (type) {
      case "HOME":
        return <Home size={15} strokeWidth={1.8} />;

      case "WORK":
        return <Briefcase size={15} strokeWidth={1.8} />;

      default:
        return <MapPinned size={15} strokeWidth={1.8} />;
    }
  }

  return (
    <div
      className="address-modal-overlay"
      onClick={onClose}
    >
      <div
        className="address-modal"
        onClick={(event) => event.stopPropagation()}
      >
        {/* =================================================
            HEADER
        ================================================= */}

        <div className="address-modal-header">

          <div>
            <h3>Select Delivery Address</h3>

            <p>
              Choose where you want your order delivered
            </p>
          </div>

          <button
            type="button"
            className="address-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} strokeWidth={1.8} />
          </button>

        </div>


        {/* =================================================
            ADDRESS LIST
        ================================================= */}

        <div className="address-modal-list">

          {addresses.length === 0 ? (

            <div className="no-addresses">

              <MapPin
                size={28}
                strokeWidth={1.5}
              />

              <p>
                You don't have any saved addresses.
              </p>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAddAddress();
                }}
              >
                Add Address
              </button>

            </div>

          ) : (

            addresses.map((item) => {

              const selected =
                selectedAddress?.addressId === item.addressId;

              return (
                <div
                  key={item.addressId}
                  className={`modal-address-card ${
                    selected ? "selected" : ""
                  }`}
                  onClick={() => onSelectAddress(item)}
                >

                  {/* =================================================
                      HEADER
                  ================================================= */}

                  <div className="modal-address-header">

                    <div className="modal-address-title">

                      <span className="modal-address-type-icon">
                        {getAddressIcon(item.addressType)}
                      </span>

                      <strong>
                        {item.addressType || "Address"}
                      </strong>

                      {item.defaultAddress && (
                        <span className="address-label">
                          DEFAULT
                        </span>
                      )}

                    </div>


                    {selected && (
                      <span className="modal-address-check">
                        <Check
                          size={14}
                          strokeWidth={2.4}
                        />
                      </span>
                    )}

                  </div>


                  {/* =================================================
                      DETAILS
                  ================================================= */}

                  <div className="modal-address-details">

                    <p>
                      {item.addressLine1}
                    </p>

                    {item.addressLine2 && (
                      <p>
                        {item.addressLine2}
                      </p>
                    )}

                    <p>
                      {item.city}, {item.state} -{" "}
                      {item.postalCode}
                    </p>

                    <p>
                      {item.country || "India"}
                    </p>

                  </div>

                </div>
              );
            })

          )}

        </div>


        {/* =================================================
            FOOTER
        ================================================= */}

        {addresses.length > 0 && (

          <div className="address-modal-footer">

            <button
              type="button"
              className="modal-add-address-button"
              onClick={() => {
                onClose();
                onAddAddress();
              }}
            >

              <Plus
                size={15}
                strokeWidth={2}
              />

              <span>
                Add New Address
              </span>

            </button>

          </div>

        )}

      </div>
    </div>
  );
}