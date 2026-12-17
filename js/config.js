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

  guestbook     Real words from real guests, with their permission. While this
                list is empty, the page shows three examples marked "Example,
                not a real guest". Add one entry and the examples disappear.
                Each entry:
                  { quote: "What they said.", names: "Ana & Miguel", stay: "Tide Villa, March 2027" }
                names is optional: leave it out if the guests would rather not be named.
                Never add made-up entries here.
*/
window.TALA_CONFIG = {
  formEndpoint: "https://formspree.io/f/mgayzjlj",
  messenger: "",
  viber: "",
  guestbook: []
};
