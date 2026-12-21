/**
 * Adresse des Kinetakt-Playgrounds (eigener Host, eigener Server im
 * ActionGraph-Repo, applications/online_playground).
 *
 * Subdomain von duebon-engineering.de, deren DNS bei Hover liegt (A-Eintrag
 * auf den Webserver, nginx leitet weiter). motiona.de kommt nicht in Frage:
 * Die Domain liegt nicht in unserem Hover-Konto, ihre Nameserver zeigen zu
 * All-Inkl. Die Adresse steht nur hier; /link, /datenschutz, später
 * /handover und der Absatz in der Datenschutzerklärung hängen daran.
 */
export const PLAYGROUND_ORIGIN = "https://play.duebon-engineering.de";

/** Kinetakt-Dokumentation, liegt auf dem Playground-Host. */
export const DOKU = `${PLAYGROUND_ORIGIN}/docs/`;
