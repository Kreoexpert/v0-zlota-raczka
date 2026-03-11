import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import {
  ArrowLeft,
  Scale,
  ShoppingCart,
  Truck,
  CreditCard,
  RotateCcw,
  Shield,
  FileText,
  AlertCircle,
  Users,
  Clock,
  Mail,
  Phone,
  MapPin,
  Package,
  CheckCircle,
  XCircle,
  Info,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Regulamin Sklepu Internetowego | Złota Rączka Warszawa",
  description:
    "Regulamin sklepu internetowego Złota Rączka Warszawa. Zasady zakupów, dostawa, zwroty, reklamacje. Elektronarzędzia Erbauer.",
  robots: "noindex, follow",
}

export default function RegulaminSklepu() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link
            href="/sklep"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Powrot do sklepu
          </Link>

          <article className="prose prose-invert max-w-none">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                <Scale className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Regulamin Sklepu Internetowego</h1>
                <p className="text-muted-foreground">Sklep Zlota Raczka - Elektronarzedzia Erbauer</p>
              </div>
            </div>

            <p className="text-muted-foreground mb-8">
              Ostatnia aktualizacja: {new Date().toLocaleDateString("pl-PL")}
            </p>

            <div className="bg-card border border-border rounded-xl p-6 mb-8">
              <p className="text-muted-foreground">
                Niniejszy Regulamin okresla zasady korzystania ze sklepu internetowego prowadzonego pod adresem
                zlota-raczka.eu/sklep, w tym zasady skladania zamowien, dostawy, platnosci, zwrotow i reklamacji.
                Regulamin zostal sporzadzony zgodnie z przepisami prawa polskiego, w tym ustawy o prawach konsumenta
                oraz Kodeksu cywilnego.
              </p>
            </div>

            {/* Sekcja 1 - Definicje */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">1. Definicje</h2>
              </div>
              <div className="pl-13 space-y-4">
                <div className="grid gap-3">
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium">Sprzedawca / Administrator</p>
                    <p className="text-muted-foreground text-sm">
                      Zlota Raczka - Uslugi Techniczne z siedziba w Warszawie, prowadzacy sklep internetowy pod adresem
                      zlota-raczka.eu/sklep.
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium">Sklep Internetowy</p>
                    <p className="text-muted-foreground text-sm">
                      Serwis internetowy dostepny pod adresem zlota-raczka.eu/sklep, za posrednictwem ktorego Klient
                      moze skladac Zamowienia na Produkty.
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium">Klient</p>
                    <p className="text-muted-foreground text-sm">
                      Osoba fizyczna posiadajaca pelna zdolnosc do czynnosci prawnych, osoba prawna lub jednostka
                      organizacyjna nieposiadajaca osobowosci prawnej, ktora sklada Zamowienie w Sklepie.
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium">Konsument</p>
                    <p className="text-muted-foreground text-sm">
                      Osoba fizyczna dokonujaca zakupu niezwiazanego bezposrednio z jej dzialalnoscia gospodarcza lub
                      zawodowa (art. 22 Kodeksu cywilnego).
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium">Produkt</p>
                    <p className="text-muted-foreground text-sm">
                      Towar dostepny w Sklepie Internetowym, w szczegolnosci elektronarzedzia marki Erbauer oraz
                      akcesoria.
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium">Zamowienie</p>
                    <p className="text-muted-foreground text-sm">
                      Oswiadczenie woli Klienta zmierzajace do zawarcia Umowy Sprzedazy, okreslajace rodzaj i liczbe
                      Produktow.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sekcja 2 - Dane Sprzedawcy */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">2. Dane Sprzedawcy</h2>
              </div>
              <div className="pl-13">
                <div className="bg-card border border-border rounded-lg p-6">
                  <p className="text-foreground font-bold text-lg mb-4">Zlota Raczka - Uslugi Techniczne</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">Warszawa, woj. mazowieckie, Polska</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                      <div>
                        <a href="tel:+48453633382" className="text-primary hover:underline">
                          +48 453 633 382
                        </a>
                        <span className="text-muted-foreground mx-2">|</span>
                        <a href="tel:+48222270766" className="text-primary hover:underline">
                          22 227 07 66
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                      <a href="mailto:zlotaraczka.zlecenia@gmail.com" className="text-primary hover:underline">
                        zlotaraczka.zlecenia@gmail.com
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">Pn-Pt: 8:00-18:00, Sb: 9:00-14:00</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Sekcja 3 - Postanowienia ogolne */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Info className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">3. Postanowienia Ogolne</h2>
              </div>
              <div className="pl-13 space-y-4">
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      Sklep Internetowy prowadzi sprzedaz detaliczna elektronarzedzi marki Erbauer oraz akcesoriow za
                      posrednictwem sieci Internet.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      Wszystkie Produkty oferowane w Sklepie sa fabrycznie nowe, wolne od wad fizycznych i prawnych oraz
                      zostaly legalnie wprowadzone na rynek polski.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      Korzystanie ze Sklepu wymaga urzadzenia z dostepem do Internetu, przegladarki internetowej oraz
                      aktywnego adresu e-mail.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      Ceny Produktow podane w Sklepie sa cenami brutto (zawieraja podatek VAT) i wyrazone sa w zlotych
                      polskich (PLN).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      Informacje o Produktach zamieszczone w Sklepie stanowia zaproszenie do zawarcia umowy w rozumieniu
                      art. 71 Kodeksu cywilnego.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Sekcja 4 - Skladanie zamowien */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">4. Skladanie Zamowien</h2>
              </div>
              <div className="pl-13 space-y-4">
                <p className="text-muted-foreground">Zamowienia mozna skladac:</p>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Przez strone internetowa</p>
                    <p className="text-muted-foreground text-sm">
                      Calodobowo, 7 dni w tygodniu poprzez formularz zamowienia na stronie zlota-raczka.eu/sklep
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Telefonicznie</p>
                    <p className="text-muted-foreground text-sm">
                      W godzinach pracy pod numerami: +48 453 633 382 lub 22 227 07 66
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground font-medium">Proces skladania zamowienia:</p>
                <ol className="space-y-3 text-muted-foreground list-decimal list-inside">
                  <li>Wybor Produktow i dodanie ich do koszyka</li>
                  <li>Wypelnienie formularza zamowienia (dane dostawy, dane do faktury)</li>
                  <li>Wybor sposobu dostawy i metody platnosci</li>
                  <li>Potwierdzenie zamowienia poprzez klikniecie przycisku "Zamawiam z obowiazkiem zaplaty"</li>
                  <li>Otrzymanie potwierdzenia przyjecia zamowienia na podany adres e-mail</li>
                </ol>
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mt-4">
                  <p className="text-foreground text-sm">
                    <strong>Uwaga:</strong> Zlozenie zamowienia stanowi oferte zawarcia umowy sprzedazy. Umowa zostaje
                    zawarta z chwila potwierdzenia przyjecia zamowienia przez Sprzedawce.
                  </p>
                </div>
              </div>
            </section>

            {/* Sekcja 5 - Platnosci */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">5. Platnosci</h2>
              </div>
              <div className="pl-13 space-y-4">
                <p className="text-muted-foreground mb-4">Wszystkie platnosci elektroniczne przetwarzane sa przez systemy platnosci Stripe, ktorego uslugi zapewniaja bezpieczenstwo i szyfrowanie poziomu bankowego. Dostepne metody platnosci to:</p>
                <div className="grid gap-3">
                  <div className="bg-card border border-border rounded-lg p-4 flex items-center gap-4">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <div>
                      <p className="text-foreground font-medium">Karta kredytowa/debetowa</p>
                      <p className="text-muted-foreground text-sm">
                        Platnosc karta visa, mastercard, oraz inne karty wspierane przez Stripe. Platnosc realizowana na bezpiecznym serwisie Stripe.
                      </p>
                    </div>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4 flex items-center gap-4">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <div>
                      <p className="text-foreground font-medium">BLIK</p>
                      <p className="text-muted-foreground text-sm">
                        Szybka platnosc mobilna za pomoca kodu BLIK. Transakcja autoryzowana kodem z aplikacji banku.
                      </p>
                    </div>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4 flex items-center gap-4">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <div>
                      <p className="text-foreground font-medium">Przelewy24</p>
                      <p className="text-muted-foreground text-sm">
                        Platnosc poprzez system Przelewy24, umozliwiajaca przelew bezposredni z konta bankowego.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mt-4">
                  <p className="text-foreground text-sm">
                    <strong>Bezpieczenstwo:</strong> Wszystkie platnosci elektroniczne sa szyfrowane za pomoca standardu SSL/TLS i przetwarzane przez Stripe, ktorego narzedzia spelnuaja wymogi PCI DSS, GDPR i innych standardow bezpieczenstwa. Dane karty nie sa przechowywane na serwerach Sklepu.
                  </p>
                </div>
                <div className="bg-card border border-border rounded-lg p-4 mt-4">
                  <p className="text-muted-foreground text-sm">
                    <strong>Potwierdzenie platnosci:</strong> Po zaksiegowaniu platnosci na koncie Sprzedawcy, Klient otrzymuje powiadomienie mailowe z potwierdzeniem zalaczeniem faktury VAT. Realizacja zamowienia rozpoczyna sie niezwlocznie po potwierdzeniu platnosci.
                  </p>
                </div>
                <p className="text-muted-foreground font-medium mt-4">Zasady zwrotu srodkow:</p>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>W przypadku zwrotu produktu w trybie prawo odstapienia od umowy lub reklamacji, srodki zostaja zwrocone na rachunek bankowy, z ktorego dokonano platnosci.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>Zwrot srodkow nastepuje w ciagu 14 dni od potwierdzenia odebrania zwrotnego produktu.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>Czas pojawienia sie srodkow na koncie Klienta zalezny jest od banku - zwykle 1-3 dni robocze.</span>
                  </li>
                </ul>
              </div>
            </section>
                <h2 className="text-xl font-semibold text-foreground">5. Platnosci</h2>
              </div>
              <div className="pl-13 space-y-4">
                <p className="text-muted-foreground mb-4">Dostepne metody platnosci:</p>
                <div className="grid gap-3">
                  <div className="bg-card border border-border rounded-lg p-4 flex items-center gap-4">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <div>
                      <p className="text-foreground font-medium">Przelew bankowy</p>
                      <p className="text-muted-foreground text-sm">
                        Tradycyjny przelew na konto bankowe Sprzedawcy. Dane do przelewu przesylane sa w potwierdzeniu
                        zamowienia.
                      </p>
                    </div>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4 flex items-center gap-4">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <div>
                      <p className="text-foreground font-medium">BLIK</p>
                      <p className="text-muted-foreground text-sm">Szybka platnosc mobilna za pomoca kodu BLIK.</p>
                    </div>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4 flex items-center gap-4">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <div>
                      <p className="text-foreground font-medium">Platnosc przy odbiorze (za pobraniem)</p>
                      <p className="text-muted-foreground text-sm">
                        Platnosc gotowka lub karta przy odbiorze przesylki od kuriera.
                      </p>
                    </div>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4 flex items-center gap-4">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <div>
                      <p className="text-foreground font-medium">Gotowka przy odbiorze osobistym</p>
                      <p className="text-muted-foreground text-sm">
                        Platnosc gotowka przy osobistym odbiorze zamowienia w Warszawie.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-card border border-border rounded-lg p-4 mt-4">
                  <p className="text-muted-foreground text-sm">
                    W przypadku platnosci przelewem, zamowienie jest realizowane po zaksiegowaniu wplaty na koncie
                    Sprzedawcy. Termin platnosci wynosi 7 dni od daty zlozenia zamowienia. Po tym terminie zamowienie
                    moze zostac anulowane.
                  </p>
                </div>
              </div>
            </section>

            {/* Sekcja 6 - Dostawa */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Truck className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">6. Dostawa</h2>
              </div>
              <div className="pl-13 space-y-4">
                <p className="text-muted-foreground mb-4">Dostepne metody dostawy:</p>
                <div className="grid gap-3">
                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-foreground font-medium">Kurier InPost</p>
                      <span className="text-primary font-semibold">od 15,99 zl</span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Dostawa kurierska pod wskazany adres. Czas dostawy: 1-2 dni robocze.
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-foreground font-medium">Paczkomat InPost</p>
                      <span className="text-primary font-semibold">od 12,99 zl</span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Dostawa do wybranego Paczkomatu. Czas dostawy: 1-2 dni robocze.
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-foreground font-medium">Odbior osobisty</p>
                      <span className="text-green-500 font-semibold">Gratis</span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Odbior osobisty w Warszawie po wczesniejszym umowieniu terminu telefonicznie.
                    </p>
                  </div>
                </div>
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mt-4">
                  <p className="text-foreground font-medium mb-2">Darmowa dostawa!</p>
                  <p className="text-muted-foreground text-sm">
                    Przy zamowieniach powyzej 500 zl dostawa kurierem InPost jest bezplatna.
                  </p>
                </div>
                <div className="space-y-3 text-muted-foreground mt-4">
                  <p>
                    <strong className="text-foreground">Czas realizacji:</strong> Zamowienia sa realizowane w ciagu 1-3
                    dni roboczych od momentu potwierdzenia zamowienia (w przypadku platnosci z gory - od momentu
                    zaksiegowania platnosci).
                  </p>
                  <p>
                    <strong className="text-foreground">Wysylka:</strong> Przesylki sa nadawane w dni robocze (Pn-Pt).
                    Zamowienia zlozone w weekendy i swieta sa realizowane najblizszego dnia roboczego.
                  </p>
                </div>
              </div>
            </section>

            {/* Sekcja 7 - Prawo odstapienia */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <RotateCcw className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">7. Prawo Odstapienia od Umowy</h2>
              </div>
              <div className="pl-13 space-y-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-foreground font-medium mb-2">14 dni na zwrot</p>
                  <p className="text-muted-foreground text-sm">
                    Konsument ma prawo odstapic od umowy zawartej na odleglosc bez podania przyczyny w terminie 14 dni
                    od dnia otrzymania Produktu.
                  </p>
                </div>

                <p className="text-muted-foreground font-medium">Aby skorzystac z prawa odstapienia:</p>
                <ol className="space-y-3 text-muted-foreground list-decimal list-inside">
                  <li>
                    Zlozyc jednoznaczne oswiadczenie o odstapieniu od umowy (e-mailem na zlotaraczka.zlecenia@gmail.com
                    lub pisemnie)
                  </li>
                  <li>Zwrocic Produkt w stanie nienaruszonym, w oryginalnym opakowaniu</li>
                  <li>Dolaczyc dowod zakupu (paragon lub fakture)</li>
                </ol>

                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-foreground font-medium mb-2">Zwrot platnosci</p>
                  <p className="text-muted-foreground text-sm">
                    Sprzedawca zwraca wszystkie otrzymane platnosci, w tym koszty dostawy (z wyjatkiem dodatkowych
                    kosztow wynikajacych z wybranego przez Konsumenta sposobu dostawy innego niz najtanszy), niezwlocznie,
                    nie pozniej niz w terminie 14 dni od dnia otrzymania oswiadczenia o odstąpieniu.
                  </p>
                </div>

                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                  <p className="text-foreground font-medium mb-2 flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-destructive" />
                    Prawo odstapienia nie przysluguje w przypadku:
                  </p>
                  <ul className="text-muted-foreground text-sm space-y-1">
                    <li>- Produktow wyprodukowanych wedlug specyfikacji Konsumenta lub sluząąych zaspokojeniu jego zindywidualizowanych potrzeb</li>
                    <li>- Produktow dostarczonych w zapieczetowanym opakowaniu, ktore zostalo otwarte po dostarczeniu</li>
                    <li>- Produktow, ktore po dostarczeniu zostaly polaczone z innymi rzeczami</li>
                  </ul>
                </div>

                <p className="text-muted-foreground text-sm">
                  Konsument ponosi bezposrednie koszty zwrotu Produktu. Konsument odpowiada za zmniejszenie wartosci
                  Produktu wynikajace z korzystania z niego w sposob wykraczajacy poza konieczny do stwierdzenia
                  charakteru, cech i funkcjonowania Produktu.
                </p>
              </div>
            </section>

            {/* Sekcja 8 - Reklamacje i gwarancja */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">8. Reklamacje i Gwarancja</h2>
              </div>
              <div className="pl-13 space-y-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-foreground font-medium mb-2">Rekodna z tytulu rekojmi</p>
                  <p className="text-muted-foreground text-sm">
                    Sprzedawca odpowiada za wady fizyczne i prawne Produktu na zasadach okreslonych w art. 556 i
                    nastepnych Kodeksu cywilnego (rekojmia). Okres rekojmi wynosi 2 lata od dnia wydania Produktu.
                  </p>
                </div>

                <p className="text-muted-foreground font-medium">Procedura reklamacyjna:</p>
                <ol className="space-y-3 text-muted-foreground list-decimal list-inside">
                  <li>Zgloszenie reklamacji e-mailem lub telefonicznie z opisem wady</li>
                  <li>Dostarczenie reklamowanego Produktu wraz z dowodem zakupu</li>
                  <li>Rozpatrzenie reklamacji w terminie 14 dni od dnia jej otrzymania</li>
                  <li>Poinformowanie Klienta o sposobie rozpatrzenia reklamacji</li>
                </ol>

                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-foreground font-medium mb-2">Gwarancja producenta</p>
                  <p className="text-muted-foreground text-sm">
                    Produkty marki Erbauer objete sa gwarancja producenta. Warunki gwarancji okreslone sa w karcie
                    gwarancyjnej dolaczonej do Produktu. Gwarancja nie wylacza, nie ogranicza ani nie zawiesza uprawnien
                    Konsumenta wynikajacych z przepisow o rekojmi.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Uprawnienia z rekojmi:</p>
                    <ul className="text-muted-foreground text-sm space-y-1">
                      <li>- Zadanie naprawy Produktu</li>
                      <li>- Zadanie wymiany na nowy</li>
                      <li>- Obnizenie ceny</li>
                      <li>- Odstapienie od umowy (przy wadzie istotnej)</li>
                    </ul>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Zgloszenie reklamacji:</p>
                    <ul className="text-muted-foreground text-sm space-y-1">
                      <li>E-mail: zlotaraczka.zlecenia@gmail.com</li>
                      <li>Tel: +48 453 633 382</li>
                      <li>Tel: 22 227 07 66</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Sekcja 9 - Ochrona danych osobowych */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">9. Ochrona Danych Osobowych (RODO)</h2>
              </div>
              <div className="pl-13 space-y-4">
                <p className="text-muted-foreground">
                  Administratorem danych osobowych Klientow jest Zlota Raczka - Uslugi Techniczne. Dane osobowe
                  przetwarzane sa zgodnie z Rozporzadzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27
                  kwietnia 2016 r. (RODO).
                </p>

                <div className="grid gap-3">
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Cel przetwarzania danych</p>
                    <p className="text-muted-foreground text-sm">
                      Realizacja zamowien, obsluga platnosci, dostawa Produktow, obsluga reklamacji, wypelnienie
                      obowiazkow prawnych (rachunkowosc, podatki).
                    </p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Podstawa prawna</p>
                    <p className="text-muted-foreground text-sm">
                      Art. 6 ust. 1 lit. b RODO (wykonanie umowy), art. 6 ust. 1 lit. c RODO (obowiazek prawny), art. 6
                      ust. 1 lit. f RODO (prawnie uzasadniony interes).
                    </p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Okres przechowywania</p>
                    <p className="text-muted-foreground text-sm">
                      Dane przechowywane sa przez okres niezbedny do realizacji zamowienia oraz przez okres wymagany
                      przepisami prawa (5 lat dla celow podatkowych).
                    </p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Prawa Klienta</p>
                    <p className="text-muted-foreground text-sm">
                      Prawo dostepu do danych, sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia danych,
                      sprzeciwu oraz skargi do UODO.
                    </p>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-muted-foreground text-sm">
                    Szczegolowe informacje dotyczace przetwarzania danych osobowych znajduja sie w{" "}
                    <Link href="/polityka-prywatnosci" className="text-primary hover:underline">
                      Polityce Prywatnosci
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>

            {/* Sekcja 10 - Postanowienia koncowe */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">10. Postanowienia Koncowe</h2>
              </div>
              <div className="pl-13 space-y-4">
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      Sprzedawca zastrzega sobie prawo do zmiany Regulaminu. Zmiany wchodzi w zycie w terminie
                      wskazanym przez Sprzedawce, nie krotszym niz 14 dni od dnia udostepnienia zmienionego Regulaminu.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      Zamowienia zlozone przed wejsciem w zycie zmian Regulaminu sa realizowane na zasadach
                      dotychczasowych.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      W sprawach nieuregulowanych niniejszym Regulaminem zastosowanie maja przepisy prawa polskiego, w
                      szczegolnosci Kodeksu cywilnego oraz ustawy o prawach konsumenta.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      Ewentualne spory powstale miedzy Sprzedawca a Klientem beda rozstrzygane w pierwszej kolejnosci
                      na drodze negocjacji, a w przypadku braku porozumienia - przez sad powszechny wlasciwy zgodnie z
                      przepisami prawa.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>
                      Konsument ma mozliwosc skorzystania z pozasadowych sposobow rozpatrywania reklamacji i dochodzenia
                      roszczen, w tym za posrednictwem platformy ODR:{" "}
                      <a
                        href="https://ec.europa.eu/consumers/odr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        ec.europa.eu/consumers/odr
                      </a>
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Kontakt */}
            <section className="mb-10">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Kontakt w sprawie Regulaminu</h3>
                <p className="text-muted-foreground mb-4">
                  W przypadku pytan dotyczacych Regulaminu lub zakupow w Sklepie prosimy o kontakt:
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="mailto:zlotaraczka.zlecenia@gmail.com"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Napisz e-mail
                  </a>
                  <a
                    href="tel:+48453633382"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-foreground rounded-lg hover:bg-secondary/80 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    +48 453 633 382
                  </a>
                </div>
              </div>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}
