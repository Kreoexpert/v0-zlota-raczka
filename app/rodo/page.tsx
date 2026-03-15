import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, Shield, UserCheck, Lock, FileText, AlertCircle, Mail } from "lucide-react"

export const metadata: Metadata = {
  title: "RODO - Ochrona Danych Osobowych | Złota Rączka Warszawa",
  description:
    "Informacje o ochronie danych osobowych zgodnie z RODO (Rozporządzenie Ogólne o Ochronie Danych) - Złota Rączka Warszawa.",
  robots: "noindex, follow",
}

export default function RODO() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Powrót do strony głównej
          </Link>

          <article className="prose prose-invert max-w-none">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">RODO</h1>
                <p className="text-muted-foreground">Rozporządzenie Ogólne o Ochronie Danych Osobowych</p>
              </div>
            </div>

            <p className="text-muted-foreground mb-8">
              Ostatnia aktualizacja: {new Date().toLocaleDateString("pl-PL")}
            </p>

            <div className="bg-card border border-border rounded-xl p-6 mb-8">
              <p className="text-muted-foreground">
                Niniejszy dokument zawiera informacje dotyczące przetwarzania danych osobowych przez firmę Złota Rączka
                zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r.
                (RODO).
              </p>
            </div>

            {/* Sekcja 1 - Administrator */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">1. Administrator Danych Osobowych</h2>
              </div>
              <div className="pl-13 space-y-4">
                <p className="text-muted-foreground">Administratorem Państwa danych osobowych jest:</p>
                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-foreground font-medium">Złota Rączka - Usługi Techniczne</p>
                  <p className="text-muted-foreground">Warszawa, Polska</p>
                  <p className="text-muted-foreground">
                    E-mail:{" "}
                    <a href="mailto:zlotaraczka.zlecenia@gmail.com" className="text-primary hover:underline">
                      zlotaraczka.zlecenia@gmail.com
                    </a>
                  </p>
                  <p className="text-muted-foreground">
                    Tel.:{" "}
                    <a               href="tel:+48531123661" className="text-primary hover:underline">
                      +48 531 123 661
                    </a>
                  </p>
                </div>
              </div>
            </section>

            {/* Sekcja 2 - Podstawa prawna */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">2. Podstawa Prawna Przetwarzania</h2>
              </div>
              <div className="pl-13 space-y-4">
                <p className="text-muted-foreground">
                  Przetwarzamy Państwa dane osobowe na następujących podstawach prawnych:
                </p>
                <div className="grid gap-4">
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Art. 6 ust. 1 lit. a) RODO - Zgoda</p>
                    <p className="text-muted-foreground text-sm">
                      Przetwarzanie danych na podstawie dobrowolnej zgody osoby, której dane dotyczą (np. zgoda na
                      otrzymywanie informacji marketingowych).
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Art. 6 ust. 1 lit. b) RODO - Umowa</p>
                    <p className="text-muted-foreground text-sm">
                      Przetwarzanie jest niezbędne do wykonania umowy lub podjęcia działań przed jej zawarciem
                      (realizacja zamówionych usług).
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Art. 6 ust. 1 lit. c) RODO - Obowiązek prawny</p>
                    <p className="text-muted-foreground text-sm">
                      Przetwarzanie jest niezbędne do wypełnienia obowiązku prawnego ciążącego na administratorze (np.
                      przepisy podatkowe, rachunkowe).
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">
                      Art. 6 ust. 1 lit. f) RODO - Prawnie uzasadniony interes
                    </p>
                    <p className="text-muted-foreground text-sm">
                      Przetwarzanie jest niezbędne do celów wynikających z prawnie uzasadnionych interesów
                      administratora (np. odpowiedź na zapytania, dochodzenie roszczeń).
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sekcja 3 - Cele przetwarzania */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">3. Cele Przetwarzania Danych</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground mb-4">Państwa dane osobowe przetwarzamy w następujących celach:</p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Świadczenie usług technicznych (hydraulika, elektryka, drobne remonty)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Odpowiadanie na zapytania przesłane przez formularz kontaktowy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Kontakt telefoniczny w sprawie zamówionych usług</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Wystawianie faktur i dokumentów księgowych</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Rozpatrywanie reklamacji i gwarancji</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Marketing własnych usług (za zgodą)</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Sekcja 4 - Kategorie danych */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">4. Kategorie Przetwarzanych Danych</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground mb-4">
                  W ramach prowadzonej działalności przetwarzamy następujące kategorie danych:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Dane identyfikacyjne</p>
                    <ul className="text-muted-foreground text-sm space-y-1">
                      <li>- Imię i nazwisko</li>
                      <li>- Nazwa firmy (w przypadku klientów biznesowych)</li>
                      <li>- NIP (w przypadku faktur)</li>
                    </ul>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Dane kontaktowe</p>
                    <ul className="text-muted-foreground text-sm space-y-1">
                      <li>- Numer telefonu</li>
                      <li>- Adres e-mail</li>
                      <li>- Adres korespondencyjny</li>
                    </ul>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Dane lokalizacyjne</p>
                    <ul className="text-muted-foreground text-sm space-y-1">
                      <li>- Adres realizacji usługi</li>
                      <li>- Dzielnica / okolica</li>
                    </ul>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Dane dotyczące usługi</p>
                    <ul className="text-muted-foreground text-sm space-y-1">
                      <li>- Rodzaj zgłoszonej usterki</li>
                      <li>- Opis problemu</li>
                      <li>- Historia zleceń</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Sekcja 5 - Prawa użytkownika */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">5. Prawa Osób, Których Dane Dotyczą</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground mb-4">Zgodnie z RODO przysługują Państwu następujące prawa:</p>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Prawo dostępu do danych (art. 15 RODO)</p>
                    <p className="text-muted-foreground text-sm">
                      Mają Państwo prawo uzyskać potwierdzenie, czy przetwarzamy Państwa dane oraz uzyskać do nich
                      dostęp.
                    </p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Prawo do sprostowania danych (art. 16 RODO)</p>
                    <p className="text-muted-foreground text-sm">
                      Mają Państwo prawo żądać niezwłocznego sprostowania nieprawidłowych danych lub uzupełnienia danych
                      niekompletnych.
                    </p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Prawo do usunięcia danych (art. 17 RODO)</p>
                    <p className="text-muted-foreground text-sm">
                      Mają Państwo prawo żądać usunięcia danych ("prawo do bycia zapomnianym") w określonych
                      przypadkach.
                    </p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Prawo do ograniczenia przetwarzania (art. 18 RODO)</p>
                    <p className="text-muted-foreground text-sm">
                      Mają Państwo prawo żądać ograniczenia przetwarzania danych w określonych sytuacjach.
                    </p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Prawo do przenoszenia danych (art. 20 RODO)</p>
                    <p className="text-muted-foreground text-sm">
                      Mają Państwo prawo otrzymać swoje dane w ustrukturyzowanym formacie oraz przesłać je innemu
                      administratorowi.
                    </p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Prawo do sprzeciwu (art. 21 RODO)</p>
                    <p className="text-muted-foreground text-sm">
                      Mają Państwo prawo wnieść sprzeciw wobec przetwarzania danych opartego na prawnie uzasadnionym
                      interesie.
                    </p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Prawo do wycofania zgody (art. 7 ust. 3 RODO)</p>
                    <p className="text-muted-foreground text-sm">
                      Jeżeli przetwarzanie odbywa się na podstawie zgody, mają Państwo prawo wycofać ją w dowolnym
                      momencie.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sekcja 6 - Okres przechowywania */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Lock className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">6. Okres Przechowywania Danych</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground mb-4">
                  Państwa dane osobowe przechowujemy przez okres niezbędny do realizacji celów przetwarzania:
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      <strong>Dane związane z umową</strong> - przez czas trwania umowy oraz okres przedawnienia
                      roszczeń (do 6 lat)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      <strong>Dane księgowe i podatkowe</strong> - przez 5 lat od końca roku podatkowego
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      <strong>Dane przetwarzane na podstawie zgody</strong> - do momentu wycofania zgody
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      <strong>Dane z formularza kontaktowego</strong> - przez 2 lata od ostatniego kontaktu
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Sekcja 7 - Odbiorcy danych */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">7. Odbiorcy Danych</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground mb-4">
                  Państwa dane mogą być przekazywane następującym kategoriom odbiorców:
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Dostawcy usług IT i hostingowych (Vercel, Supabase)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Dostawcy usług e-mail (Web3Forms)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Biuro rachunkowe (w zakresie dokumentacji księgowej)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Organy państwowe (na żądanie zgodne z prawem)</span>
                  </li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  <strong>Przekazywanie danych do państw trzecich:</strong> Niektórzy dostawcy usług mogą przetwarzać
                  dane poza Europejskim Obszarem Gospodarczym. W takich przypadkach zapewniamy odpowiednie
                  zabezpieczenia zgodnie z art. 46 RODO (standardowe klauzule umowne).
                </p>
              </div>
            </section>

            {/* Sekcja 8 - Bezpieczeństwo */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Lock className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">8. Bezpieczeństwo Danych</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground mb-4">
                  Stosujemy odpowiednie środki techniczne i organizacyjne zapewniające bezpieczeństwo przetwarzanych
                  danych:
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Szyfrowanie połączenia SSL/TLS</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Bezpieczne przechowywanie danych w certyfikowanych centrach danych</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Ograniczony dostęp do danych (zasada need-to-know)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>Regularne aktualizacje systemów bezpieczeństwa</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Sekcja 9 - Skarga do UODO */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">9. Prawo do Skargi</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground mb-4">
                  Jeżeli uważają Państwo, że przetwarzanie danych osobowych narusza przepisy RODO, przysługuje Państwu
                  prawo wniesienia skargi do organu nadzorczego:
                </p>
                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-foreground font-medium">Prezes Urzędu Ochrony Danych Osobowych</p>
                  <p className="text-muted-foreground">ul. Stawki 2, 00-193 Warszawa</p>
                  <p className="text-muted-foreground">
                    Strona:{" "}
                    <a
                      href="https://uodo.gov.pl"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      uodo.gov.pl
                    </a>
                  </p>
                </div>
              </div>
            </section>

            {/* Sekcja 10 - Kontakt */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">10. Kontakt w Sprawach Ochrony Danych</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground mb-4">
                  W sprawach związanych z ochroną danych osobowych prosimy o kontakt:
                </p>
                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-muted-foreground">
                    E-mail:{" "}
                    <a href="mailto:zlotaraczka.zlecenia@gmail.com" className="text-primary hover:underline">
                      zlotaraczka.zlecenia@gmail.com
                    </a>
                  </p>
                  <p className="text-muted-foreground">
                    Telefon:{" "}
                    <a               href="tel:+48531123661" className="text-primary hover:underline">
                      +48 453 633 382
                    </a>
                  </p>
                </div>
                <p className="text-muted-foreground mt-4">
                  Na Państwa zapytania dotyczące ochrony danych odpowiadamy w terminie 30 dni od otrzymania żądania.
                </p>
              </div>
            </section>

            {/* Linki do powiązanych stron */}
            <section className="mt-12 pt-8 border-t border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Powiązane dokumenty</h3>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/polityka-prywatnosci"
                  className="inline-flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Polityka Prywatności
                </Link>
                <Link
                  href="/polityka-cookies"
                  className="inline-flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Polityka Cookies
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}
