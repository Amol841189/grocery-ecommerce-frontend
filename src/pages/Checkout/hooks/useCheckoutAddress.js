import { useEffect, useState } from "react";

import {
  getUserAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
} from "../../../services/addressService";

const emptyAddress = {
  addressId: null,
  userId: null,

  fullName: "",
  mobileNumber: "",

  addressLine1: "",
  addressLine2: "",

  city: "",
  state: "",

  postalCode: "",
  country: "India",

  addressType: "HOME",
  defaultAddress: false,
};

export default function useCheckoutAddress() {
  const [addresses, setAddresses] = useState([]);
  const [address, setAddress] = useState(emptyAddress);

  const [addressSaved, setAddressSaved] = useState(false);

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAddresses();
  }, []);

  async function loadAddresses() {
    try {
      setLoading(true);

      const data = await getUserAddresses();

      console.log("Addresses from backend:", data);

      setAddresses(data);

      const defaultAddress = data.find(
        (item) => item.defaultAddress === true
      );

      if (defaultAddress) {
        setAddress(defaultAddress);
        setAddressSaved(true);
      } else if (data.length > 0) {
        setAddress(data[0]);
        setAddressSaved(true);
      } else {
        setAddress(emptyAddress);
        setAddressSaved(false);
      }
    } catch (error) {
      console.error("Failed to load addresses:", error);

      setAddresses([]);
      setAddress(emptyAddress);
      setAddressSaved(false);
    } finally {
      setLoading(false);
    }
  }

  function handleAddressChange(event) {
    const { name, value } = event.target;

    setAddress((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSaveAddress() {
    if (!address.addressLine1.trim()) {
      alert("Please enter your delivery address.");
      return;
    }

    if (!address.city.trim()) {
      alert("Please enter your city.");
      return;
    }

    if (!address.state.trim()) {
      alert("Please enter your state.");
      return;
    }

    if (!/^\d{6}$/.test(address.postalCode)) {
      alert("Please enter a valid 6 digit pincode.");
      return;
    }

    try {
      const addressData = {
        addressLine1: address.addressLine1.trim(),
        addressLine2: address.addressLine2?.trim() || "",
        city: address.city.trim(),
        state: address.state.trim(),
        postalCode: address.postalCode.trim(),
        country: address.country?.trim() || "India",
        addressType: address.addressType || "HOME",
        defaultAddress: address.defaultAddress || false,
      };

      let savedAddress;

      if (address.addressId) {
        savedAddress = await updateAddress(
          address.addressId,
          addressData
        );
      } else {
        savedAddress = await createAddress(addressData);
      }

      await loadAddresses();

      setAddress(savedAddress);
      setAddressSaved(true);

      sessionStorage.setItem(
        "checkoutAddress",
        JSON.stringify(savedAddress)
      );

      setShowAddressForm(false);
    } catch (error) {
      console.error("Failed to save address:", error);

      alert("Unable to save address. Please try again.");
    }
  }

  function handleSelectAddress(selectedAddress) {
    setAddress(selectedAddress);
    setAddressSaved(true);
    setShowAddressModal(false);

    sessionStorage.setItem(
      "checkoutAddress",
      JSON.stringify(selectedAddress)
    );
  }

  function handleEditAddress() {
    setShowAddressForm(true);
  }

  async function handleRemoveAddress() {
    if (!address.addressId) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to remove this address?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteAddress(address.addressId);

      sessionStorage.removeItem("checkoutAddress");

      setAddress(emptyAddress);
      setAddressSaved(false);
      setShowAddressForm(false);

      await loadAddresses();
    } catch (error) {
      console.error("Failed to delete address:", error);

      alert("Unable to delete address.");
    }
  }

  function handleCancelAddressForm() {
    if (addressSaved) {
      setShowAddressForm(false);
    } else {
      setAddress(emptyAddress);
      setShowAddressForm(false);
    }
  }

  function handleAddAddress() {
    setAddress(emptyAddress);
    setAddressSaved(false);
    setShowAddressForm(true);
  }

  return {
    addresses,
    address,

    addressSaved,

    showAddressForm,
    showAddressModal,

    loading,

    setShowAddressForm,
    setShowAddressModal,

    handleAddressChange,
    handleSaveAddress,
    handleSelectAddress,
    handleEditAddress,
    handleRemoveAddress,
    handleCancelAddressForm,
    handleAddAddress,

    emptyAddress,
  };
}