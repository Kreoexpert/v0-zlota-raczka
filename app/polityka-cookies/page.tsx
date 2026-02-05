import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft, Cookie, Settings, BarChart3, Megaphone, Shield, Info, Monitor, Mail } from "lucide-react"

export const metadata: Metadata = {
  title: "Polityka Cookies | Złota Rączka Warszawa",
  description:
    "Polityka plików cookies - Złota Rączka Warszawa. Dowiedz się jakich plików cookie używamy i jak nimi zarządzać.",
  robots: "noindex, follow",
}

export default function PolitykaCookies() {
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
                <Cookie className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Polityka Cookies</h1>
                <p className="text-muted-foreground">Informacje o plikach cookie</p>
              </div>
            </div>

            <p className="text-muted-foreground mb-8">
              Ostatnia aktualizacja: {new Date().toLocaleDateString("pl-PL")}
            </p>

            <div className="bg-card border border-border rounded-xl p-6 mb-8">
              <p className="text-muted-foreground">
                Niniejsza Polityka Cookies wyjaśnia, czym są pliki cookie, jakie rodzaje plików cookie stosujemy na
                naszej stronie oraz w jaki sposób możesz zarządzać swoimi preferencjami dotyczącymi plików cookie.
              </p>
            </div>

            {/* Sekcja 1 - Czym są pliki cookie */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Info className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">1. Czym Są Pliki Cookie?</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground">
                  Pliki cookie (ciasteczka) to małe pliki tekstowe przechowywane na Państwa urządzeniu (komputerze,
                  tablecie, smartfonie) podczas odwiedzania stron internetowych. Służą one do zapamiętywania preferencji
                  użytkownika, analizy ruchu na stronie oraz personalizacji treści. Pliki cookie nie zawierają danych
                  osobowych i nie mogą być używane do bezpośredniej identyfikacji użytkownika.
                </p>
              </div>
            </section>

            {/* Sekcja 2 - Rodzaje plików cookie */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Settings className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">2. Rodzaje Plików Cookie</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground mb-4">
                  Na naszej stronie wykorzystujemy następujące rodzaje plików cookie:
                </p>

                <div className="space-y-4">
                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-3 h-3 rounded-full bg-primary" />
                      <h3 className="font-semibold text-foreground">Niezbędne pliki cookie</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Są konieczne do prawidłowego funkcjonowania strony. Umożliwiają podstawowe funkcje, takie jak
                      nawigacja po stronie i dostęp do bezpiecznych obszarów. Bez tych plików strona nie może działać
                      prawidłowo. Nie wymagają zgody użytkownika zgodnie z art. 173 ust. 3 Prawa telekomunikacyjnego.
                    </p>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-3 h-3 rounded-full bg-blue-500" />
                      <h3 className="font-semibold text-foreground">Funkcjonalne pliki cookie</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Pozwalają zapamiętać wybory dokonane przez użytkownika (np. preferencje językowe, region) i
                      dostarczać ulepszone, bardziej spersonalizowane funkcje. Informacje zbierane przez te pliki mogą
                      być anonimizowane i nie śledzą aktywności użytkownika na innych stronach.
                    </p>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-3 h-3 rounded-full bg-green-500" />
                      <h3 className="font-semibold text-foreground">Analityczne pliki cookie</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Pomagają nam zrozumieć, w jaki sposób użytkownicy korzystają ze strony, zbierając i raportując
                      informacje anonimowo. Dzięki nim możemy ulepszać naszą stronę i dostosowywać ją do potrzeb
                      użytkowników. Używamy Google Analytics do analizy ruchu na stronie.
                    </p>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-3 h-3 rounded-full bg-purple-500" />
                      <h3 className="font-semibold text-foreground">Marketingowe pliki cookie</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Służą do śledzenia użytkowników na stronach internetowych. Ich celem jest wyświetlanie reklam,
                      które są istotne i angażujące dla poszczególnych użytkowników, a tym samym bardziej wartościowe
                      dla wydawców i reklamodawców.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sekcja 3 - Lista używanych plików cookie */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">3. Lista Używanych Plików Cookie</h2>
              </div>
              <div className="pl-13">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-muted-foreground border border-border rounded-lg overflow-hidden">
                    <thead className="bg-card">
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-foreground font-medium">Nazwa</th>
                        <th className="text-left py-3 px-4 text-foreground font-medium">Typ</th>
                        <th className="text-left py-3 px-4 text-foreground font-medium">Cel</th>
                        <th className="text-left py-3 px-4 text-foreground font-medium">Czas</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border">
                        <td className="py-3 px-4 font-mono text-xs">cookie-consent</td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-primary"></span>
                            Niezbędne
                          </span>
                        </td>
                        <td className="py-3 px-4">Przechowuje preferencje dotyczące plików cookie</td>
                        <td className="py-3 px-4">1 rok</td>
                      </tr>
                      <tr className="border-b border-border">
                        <td className="py-3 px-4 font-mono text-xs">_ga</td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                            Analityczne
                          </span>
                        </td>
                        <td className="py-3 px-4">Google Analytics - rozróżnianie użytkowników</td>
                        <td className="py-3 px-4">2 lata</td>
                      </tr>
                      <tr className="border-b border-border">
                        <td className="py-3 px-4 font-mono text-xs">_gid</td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                            Analityczne
                          </span>
                        </td>
                        <td className="py-3 px-4">Google Analytics - rozróżnianie użytkowników</td>
                        <td className="py-3 px-4">24 godz.</td>
                      </tr>
                      <tr className="border-b border-border">
                        <td className="py-3 px-4 font-mono text-xs">_gat</td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                            Analityczne
                          </span>
                        </td>
                        <td className="py-3 px-4">Google Analytics - ograniczanie liczby zapytań</td>
                        <td className="py-3 px-4">1 min.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Sekcja 4 - Zarządzanie plikami cookie */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">4. Zarządzanie Plikami Cookie</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground mb-4">
                  Możecie Państwo zarządzać preferencjami dotyczącymi plików cookie na kilka sposobów:
                </p>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Centrum Preferencji Cookie</p>
                    <p className="text-muted-foreground text-sm">
                      Kliknij ikonę ciasteczka w lewym dolnym rogu strony, aby otworzyć panel zarządzania preferencjami
                      i dostosować ustawienia plików cookie.
                    </p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Ustawienia przeglądarki</p>
                    <p className="text-muted-foreground text-sm">
                      Większość przeglądarek internetowych pozwala na zarządzanie plikami cookie poprzez ustawienia
                      prywatności. Możesz blokować lub usuwać pliki cookie.
                    </p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="text-foreground font-medium">Usunięcie plików cookie</p>
                    <p className="text-muted-foreground text-sm">
                      W każdej chwili możesz usunąć wszystkie pliki cookie zapisane na Twoim urządzeniu poprzez
                      ustawienia przeglądarki.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sekcja 5 - Instrukcje dla przeglądarek */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Monitor className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">5. Jak Wyłączyć Pliki Cookie?</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground mb-4">Instrukcje dla najpopularniejszych przeglądarek:</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Google Chrome</p>
                    <p className="text-muted-foreground text-sm">
                      Ustawienia → Prywatność i bezpieczeństwo → Pliki cookie i inne dane witryn
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Mozilla Firefox</p>
                    <p className="text-muted-foreground text-sm">
                      Opcje → Prywatność i bezpieczeństwo → Ciasteczka i dane stron
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Microsoft Edge</p>
                    <p className="text-muted-foreground text-sm">
                      Ustawienia → Pliki cookie i uprawnienia witryn → Pliki cookie
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-foreground font-medium mb-2">Safari</p>
                    <p className="text-muted-foreground text-sm">
                      Preferencje → Prywatność → Pliki cookie i dane witryn
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground mt-4 text-sm">
                  <strong>Uwaga:</strong> Wyłączenie plików cookie może wpłynąć na funkcjonalność strony i uniemożliwić
                  korzystanie z niektórych jej funkcji.
                </p>
              </div>
            </section>

            {/* Sekcja 6 - Zmiany */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Megaphone className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">6. Zmiany w Polityce Cookies</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground">
                  Zastrzegamy sobie prawo do wprowadzania zmian w niniejszej Polityce Cookies. O wszelkich istotnych
                  zmianach będziemy informować poprzez aktualizację daty na początku dokumentu oraz wyświetlenie
                  stosownego komunikatu na stronie. Zalecamy regularne sprawdzanie tej strony w celu zapoznania się z
                  ewentualnymi zmianami.
                </p>
              </div>
            </section>

            {/* Sekcja 7 - Kontakt */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">7. Kontakt</h2>
              </div>
              <div className="pl-13">
                <p className="text-muted-foreground mb-4">
                  W przypadku pytań dotyczących plików cookie prosimy o kontakt:
                </p>
                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-muted-foreground">
                    E-mail:{" "}
                    <a href="mailto:zlotaraczka.zlecenia@gmail.com" className="text-primary hover:underline">
                      zlotaraczka.zlecenia@gmail.com
                    </a>
                  </p>
                  <p className="text-muted-foreground">
                    Tel.:{" "}
                    <a href="tel:+48453633382" className="text-primary hover:underline">
                      +48 453 633 382
                    </a>
                  </p>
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
