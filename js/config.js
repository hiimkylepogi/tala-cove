/*
  Tala Cove site settings. Edit these, no other code needs to change.

  formEndpoint  Where reservation requests are sent, as JSON (POST).
                Works with Formspree: create a form at https://formspree.io,
                then paste its endpoint, e.g. "https://formspree.io/f/abcdwxyz".
                Leave it empty and the form stays a demo: nothing is sent.

  messenger     Your Facebook Page username, for an m.me/<username> link.
  viber         Your Viber number in international format, e.g. "+639171234567".
                Leave either empty to hide that link. With both empty, the
                "Rather ask first?" line is hidden.
*/
window.TALA_CONFIG = {
  formEndpoint: "",
  messenger: "",
  viber: ""
};
