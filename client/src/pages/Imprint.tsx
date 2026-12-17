import { useLanguage } from '@/contexts/LanguageContext';
import SeitenRahmen from '@/components/SeitenRahmen';

export default function Imprint() {
  const { t } = useLanguage();

  return (
    <SeitenRahmen>

      {/* Main Content */}
      <div className="container max-w-4xl py-12 md:py-16">
        <h1 className="mb-8 text-[32px] leading-[38px] md:text-5xl md:leading-[54px]">
          {t.imprint.title}
        </h1>

        {/* Company Details Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-4 pb-2 border-b-2 border-primary">
            {t.imprint.companyDetails}
          </h2>
          <div className="space-y-2 text-muted-foreground">
            <p className="font-semibold text-lg">{t.imprint.companyName}</p>
            <p>{t.imprint.address}</p>
            <p>{t.imprint.city}</p>
            <p>{t.imprint.country}</p>
          </div>
        </section>

        {/* Legal Information Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-4 pb-2 border-b-2 border-primary">
            {t.imprint.legalInformation}
          </h2>
          <div className="space-y-3 text-muted-foreground">
            <div>
              <p className="font-semibold">{t.imprint.registerCourt}</p>
              <p>{t.imprint.registerCourtValue}</p>
            </div>
            <div>
              <p className="font-semibold">{t.imprint.managingDirector}</p>
              <p>{t.imprint.managingDirectorValue}</p>
            </div>
            <div>
              <p className="font-semibold">{t.imprint.vatId}</p>
              <p>{t.imprint.vatIdValue}</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-4 pb-2 border-b-2 border-primary">
            {t.imprint.contact}
          </h2>
          <div className="space-y-3 text-muted-foreground">
            <div>
              <p className="font-semibold">{t.imprint.phone}</p>
              <a href="tel:+4970711384161" className="text-primary hover:text-primary/80">
                {t.imprint.phoneValue}
              </a>
            </div>
            <div>
              <p className="font-semibold">{t.imprint.email}</p>
              <a href="mailto:mail@duebon-engineering.de" className="text-primary hover:text-primary/80">
                {t.imprint.emailValue}
              </a>
            </div>
            <div>
              <p className="font-semibold">{t.imprint.website}</p>
              <a 
                href="https://www.duebon-engineering.de" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80"
              >
                {t.imprint.websiteValue}
              </a>
            </div>
          </div>
        </section>
      </div>
    </SeitenRahmen>
  );
}
