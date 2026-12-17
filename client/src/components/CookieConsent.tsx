import { useState, useEffect } from "react";
import { Link } from "wouter";
import { X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  EINWILLIGUNG_KEY,
  analyticsAufraeumen,
  analyticsLaden,
} from "@/lib/analytics";

export default function CookieConsent() {
  const { t } = useLanguage();
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem(EINWILLIGUNG_KEY);
    if (!consent) {
      // Show banner after a short delay for better UX
      const timer = setTimeout(() => setShowBanner(true), 1000);
      return () => clearTimeout(timer);
    }
    // Die Entscheidung aus einem früheren Besuch anwenden. Ohne diesen Zweig
    // bliebe der localStorage-Eintrag folgenlos — genau das war der Fehler:
    // der Banner hat die Wahl gespeichert und niemand hat sie gelesen.
    if (consent === "accepted") {
      analyticsLaden();
    } else {
      analyticsAufraeumen();
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(EINWILLIGUNG_KEY, "accepted");
    setShowBanner(false);
    analyticsLaden();
  };

  const handleDecline = () => {
    localStorage.setItem(EINWILLIGUNG_KEY, "declined");
    setShowBanner(false);
    // Räumt _ga-Cookies weg, die aus der Zeit stammen, in der gtag.js
    // ungefragt im <head> lief.
    analyticsAufraeumen();
  };

  const handleClose = () => {
    // Closing without action is treated as decline
    handleDecline();
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-in slide-in-from-bottom duration-500">
      <div className="bg-card border-t-2 border-primary shadow-lg">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            {/* Content */}
            <div className="flex-1 pr-4">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {t.cookieConsent.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-2">
                {t.cookieConsent.description}
              </p>
              <Link href="/privacy">
                <span className="text-primary hover:text-primary/80 text-sm font-medium underline cursor-pointer">
                  {t.cookieConsent.learnMore}
                </span>
              </Link>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                onClick={handleDecline}
                className="px-6 py-2.5 text-muted-foreground bg-secondary hover:bg-accent rounded-lg font-medium transition-colors duration-200"
              >
                {t.cookieConsent.decline}
              </button>
              <button
                onClick={handleAccept}
                className="px-6 py-2.5 text-primary-foreground bg-primary hover:bg-primary/90 rounded-lg font-medium transition-colors duration-200 "
              >
                {t.cookieConsent.accept}
              </button>
              <button
                onClick={handleClose}
                className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
