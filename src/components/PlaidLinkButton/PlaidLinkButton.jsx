// src/components/PlaidLinkButton.jsx
import React from "react";
import { usePlaidLink } from "react-plaid-link";
import "./PlaidLinkButton.css"; // for styling based on variants

const PlaidLinkButton = ({ variant = "primary", text = "Link Bank", onSuccessCallback }) => {
  const { open, ready } = usePlaidLink({
    token: "<REPLACE_WITH_LINK_TOKEN>", // Get from your backend
    onSuccess: (public_token, metadata) => {
      console.log("Plaid Success:", public_token, metadata);
      if (onSuccessCallback) onSuccessCallback(public_token, metadata);
    },
    onExit: (err, metadata) => {
      console.warn("Plaid exited:", err, metadata);
    },
  });

  return (
    <button
      className={`plaid-link-button ${variant}`}
      onClick={() => open()}
      disabled={!ready}
    >
      {text}
    </button>
  );
};

export default PlaidLinkButton;
