import ReactDOM from 'react-dom'
import React from 'react'
import App from "./components/App";
import { AuthClient } from "@dfinity/auth-client";

const init = async () => {
  const authClient = await AuthClient.create();
  if (await authClient.isAuthenticated()) {
    handleAuthenticated(authClient);
  } else {
    authClient.login({
      identityProvider: "http://127.0.0.1:8000/?canisterId=$(dfx canister id internet_identity)",
      onSuccess: () => handleAuthenticated(authClient),
    });
  }
};

async function handleAuthenticated(authClient) {
  const identity = authClient.getIdentity();
  const principal = identity.getPrincipal();
  console.log("Authenticated Principal:", principal.toText());
  ReactDOM.render(<App />, document.getElementById("root"));
}

init();


