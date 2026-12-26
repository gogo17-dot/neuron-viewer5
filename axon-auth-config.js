/**
 * AXON accounts. Accounts stay OFF while url or key is empty: nothing is
 * shown and nothing is sent anywhere. The url and the anon/publishable key
 * are public by design (row-level security protects the data); never put
 * the service_role / secret key here.
 */
window.AXON_AUTH = {
  url: "",
  key: "",
  google: false,
};
