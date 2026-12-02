import {
  Check,
  MapPin,
  Pencil,
  Plus,
  RefreshCw,
  Home,
  Briefcase,
  MapPinned,
  User,
  Phone,
} from "lucide-react";

import "./DeliveryAddress.css";

export default function DeliveryAddress({
  address,

  showAddressForm,
  addressSaved,

  onShowAddressModal,

  onAddressChange,
  onSaveAddress,
  onEditAddress,
  onShowForm,
  onCancel,
}) {
  // =====================================================
  // ADDRESS TYPE ICON
  // =====================================================

  function getAddressTypeIcon(type) {
    switch (type) {
      case "HOME":
        return <Home size={13} strokeWidth={1.8} />;

      case "WORK":
        return <Briefcase size={13} strokeWidth={1.8} />;

      default:
        return <MapPinned size={13} strokeWidth={1.8} />;
    }
  }

  return (
    <div className="checkout-card">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="checkout-card-header">

        <div>

          <span className="checkout-step">
            1
          </span>

          <div>
            <h2>
              Delivery Address
            </h2>

            <p>
              Where should we deliver your order?
            </p>
          </div>

        </div>

      </div>


      {/* =================================================
          SELECTED ADDRESS
      ================================================= */}

      {addressSaved && !showAddressForm ? (

        <div className="saved-address">

          {/* =================================================
              ADDRESS HEADER
          ================================================= */}

          <div className="saved-address-header">

            <div className="saved-address-title">

              <span className="address-label">

                {getAddressTypeIcon(
                  address.addressType
                )}

                {address.addressType || "HOME"}

              </span>


              <span className="saved-address-name">

                {address.fullName}

              </span>


              {address.defaultAddress && (

                <span className="default-address-badge">
                  Default
                </span>

              )}

            </div>


            <span className="address-check">

              <Check
                size={14}
                strokeWidth={2.5}
              />

            </span>

          </div>


          {/* =================================================
              ADDRESS DETAILS
          ================================================= */}

          <div className="saved-address-details">

            <p>
              <MapPin
                size={14}
                strokeWidth={1.7}
              />

              <span>
                {address.addressLine1}
              </span>
            </p>


            {address.addressLine2 && (

              <p>

                <span className="address-detail-spacer" />

                <span>
                  {address.addressLine2}
                </span>

              </p>

            )}


            <p>

              <span className="address-detail-spacer" />

              <span>
                {address.city},{" "}
                {address.state} -{" "}
                {address.postalCode}
              </span>

            </p>


            <p>

              <span className="address-detail-spacer" />

              <span>
                {address.country || "India"}
              </span>

            </p>


            {address.mobileNumber && (

              <p>

                <Phone
                  size={14}
                  strokeWidth={1.7}
                />

                <span>
                  {address.mobileNumber}
                </span>

              </p>

            )}

          </div>


          {/* =================================================
              ACTIONS
          ================================================= */}

          <div className="saved-address-actions">

            <button
              type="button"
              onClick={onEditAddress}
              className="edit-address-button"
            >

              <Pencil
                size={14}
                strokeWidth={1.8}
              />

              <span>
                Edit
              </span>

            </button>


            <button
              type="button"
              onClick={onShowAddressModal}
              className="change-address-button"
            >

              <RefreshCw
                size={14}
                strokeWidth={1.8}
              />

              <span>
                Change Address
              </span>

            </button>

          </div>

        </div>

      ) : (

        <>

          {/* =================================================
              ADD ADDRESS BUTTON
          ================================================= */}

          {!showAddressForm && (

            <button
              type="button"
              className="add-address-button"
              onClick={onShowForm}
            >

              <Plus
                size={18}
                strokeWidth={1.9}
              />

              <span>
                Add New Address
              </span>

            </button>

          )}


          {/* =================================================
              ADDRESS FORM
          ================================================= */}

          {showAddressForm && (

            <div className="checkout-form">

              {/* =================================================
                  NAME + MOBILE
              ================================================= */}

              <div className="checkout-form-row">

                <div className="checkout-field">

                  <label>
                    Full Name
                  </label>

                  <div className="input-with-icon">

                    <User
                      size={15}
                      strokeWidth={1.7}
                    />

                    <input
                      type="text"
                      name="fullName"
                      value={address.fullName || ""}
                      onChange={onAddressChange}
                      placeholder="Enter full name"
                    />

                  </div>

                </div>


                <div className="checkout-field">

                  <label>
                    Mobile Number
                  </label>

                  <div className="input-with-icon">

                    <Phone
                      size={15}
                      strokeWidth={1.7}
                    />

                    <input
                      type="tel"
                      name="mobileNumber"
                      value={address.mobileNumber || ""}
                      onChange={onAddressChange}
                      placeholder="Enter mobile number"
                      maxLength="10"
                    />

                  </div>

                </div>

              </div>


              {/* =================================================
                  ADDRESS LINE 1
              ================================================= */}

              <div className="checkout-field">

                <label>
                  Address
                </label>

                <textarea
                  name="addressLine1"
                  value={address.addressLine1 || ""}
                  onChange={onAddressChange}
                  placeholder="House no., building, street, area"
                  rows="3"
                />

              </div>


              {/* =================================================
                  ADDRESS LINE 2
              ================================================= */}

              <div className="checkout-field">

                <label>

                  Address Line 2

                  <span className="optional-label">
                    Optional
                  </span>

                </label>

                <input
                  type="text"
                  name="addressLine2"
                  value={address.addressLine2 || ""}
                  onChange={onAddressChange}
                  placeholder="Apartment, landmark, area"
                />

              </div>


              {/* =================================================
                  CITY / STATE / PINCODE
              ================================================= */}

              <div className="checkout-form-row">

                <div className="checkout-field">

                  <label>
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={address.city || ""}
                    onChange={onAddressChange}
                    placeholder="City"
                  />

                </div>


                <div className="checkout-field">

                  <label>
                    State
                  </label>

                  <input
                    type="text"
                    name="state"
                    value={address.state || ""}
                    onChange={onAddressChange}
                    placeholder="State"
                  />

                </div>


                <div className="checkout-field">

                  <label>
                    Pincode
                  </label>

                  <input
                    type="text"
                    name="postalCode"
                    value={address.postalCode || ""}
                    onChange={onAddressChange}
                    placeholder="Pincode"
                    maxLength="6"
                  />

                </div>

              </div>


              {/* =================================================
                  COUNTRY + ADDRESS TYPE
              ================================================= */}

              <div className="checkout-form-row">

                <div className="checkout-field">

                  <label>
                    Country
                  </label>

                  <input
                    type="text"
                    name="country"
                    value={address.country || "India"}
                    onChange={onAddressChange}
                    placeholder="Country"
                  />

                </div>


                <div className="checkout-field">

                  <label>
                    Address Type
                  </label>

                  <div className="select-with-icon">

                    {getAddressTypeIcon(
                      address.addressType
                    )}

                    <select
                      name="addressType"
                      value={address.addressType || "HOME"}
                      onChange={onAddressChange}
                    >

                      <option value="HOME">
                        Home
                      </option>

                      <option value="WORK">
                        Work
                      </option>

                      <option value="OTHER">
                        Other
                      </option>

                    </select>

                  </div>

                </div>

              </div>


              {/* =================================================
                  FORM ACTIONS
              ================================================= */}

              <div className="address-form-actions">

                <button
                  type="button"
                  className="save-address-button"
                  onClick={onSaveAddress}
                >

                  <Check
                    size={15}
                    strokeWidth={2}
                  />

                  <span>
                    {address.addressId
                      ? "Update Address"
                      : "Save Address"}
                  </span>

                </button>


                <button
                  type="button"
                  className="cancel-address-button"
                  onClick={onCancel}
                >
                  Cancel
                </button>

              </div>

            </div>

          )}

        </>

      )}

    </div>
  );
}