import Link from 'next/link'
import { sql, queryMany } from '@/lib/db'
import {
  Star,
  Gift,
  Award,
  TrendingUp,
  CheckCircle,
  Coins,
  ArrowRight,
  Crown,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Program Lojalnościowy | DAMBUD TEAM Warszawa',
  description:
    'Dołącz do programu lojalnościowego DAMBUD TEAM Warszawa. Zbieraj punkty za każde zlecenie i wymieniaj je na atrakcyjne rabaty. Hydraulik, elektryk, DAMBUD TEAM z bonusami.',
  alternates: {
    canonical: 'https://dambudteam.com/program-lojalnosciowy',
  },
  openGraph: {
    title: 'Program Lojalnościowy | DAMBUD TEAM Warszawa',
    description: 'Zbieraj punkty za zlecenia i wymieniaj na rabaty. Program lojalnościowy DAMBUD TEAM Warszawa.',
    url: 'https://dambudteam.com/program-lojalnosciowy',
    type: 'website',
  },
}

const tiers = [
  {
    name: 'Startowy',
    minPoints: 0,
    maxPoints: 499,
    color: 'bg-slate-100 text-slate-700 border-slate-200',
    icon: Star,
    benefits: ['1 punkt za kazde 10 zl', 'Dostep do podstawowych nagrod'],
  },
  {
    name: 'Brazowy',
    minPoints: 500,
    maxPoints: 1499,
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    icon: Award,
    benefits: [
      '1.2 punktu za kazde 10 zl',
      'Dostep do wiekszych rabatow',
      'Priorytetowa obsluga',
    ],
  },
  {
    name: 'Srebrny',
    minPoints: 1500,
    maxPoints: 2999,
    color: 'bg-slate-200 text-slate-800 border-slate-300',
    icon: TrendingUp,
    benefits: [
      '1.5 punktu za kazde 10 zl',
      'Ekskluzywne promocje',
      'Darmowy dojazd przy zleceniach powyzej 300 zl',
    ],
  },
  {
    name: 'Zloty',
    minPoints: 3000,
    maxPoints: null,
    color: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    icon: Crown,
    benefits: [
      '2 punkty za kazde 10 zl',
      'Najwyzsze rabaty',
      'Darmowy dojazd zawsze',
      'Dedykowany opiekun klienta',
    ],
  },
]

interface LoyaltyReward {
  id: string
  name: string
  description: string | null
  points_required: number
  discount_percent: number | null
  discount_amount: number | null
  is_active: boolean
}

export default async function ProgramLojalnosciowyPage() {
  // Fetch available rewards
  const rewards = await queryMany<LoyaltyReward>(
    sql`SELECT * FROM loyalty_rewards WHERE is_active = true ORDER BY points_required ASC`
  )

  return (
    <>
      <Header />
      <main className="min-h-screen pt-24">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-yellow-50 via-background to-primary/5 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4">
                <Gift className="w-3 h-3 mr-1" />
                Program Lojalnosciowy
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Zbieraj punkty, odbieraj nagrody
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Dolacz do naszego programu lojalnosciowego i otrzymuj atrakcyjne rabaty za kazde
                zlecenie. Im wiecej korzystasz z naszych uslug, tym wiecej zyskujesz!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/rejestracja">
                  <Button size="lg" className="gap-2">
                    Dolacz teraz
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/auth/logowanie">
                  <Button size="lg" variant="outline">
                    Mam juz konto
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Jak to dziala?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
                <h3 className="font-bold mb-2">Zaloz konto</h3>
                <p className="text-muted-foreground text-sm">
                  Zarejestruj sie bezplatnie i automatycznie dolacz do programu lojalnosciowego.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">2</span>
                </div>
                <h3 className="font-bold mb-2">Zbieraj punkty</h3>
                <p className="text-muted-foreground text-sm">
                  Za kazde zlecenie otrzymujesz punkty - 1 punkt za kazde wydane 10 zl.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">3</span>
                </div>
                <h3 className="font-bold mb-2">Wymieniaj na nagrody</h3>
                <p className="text-muted-foreground text-sm">
                  Wymieniaj zgromadzone punkty na rabaty i darmowe uslugi.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Tiers */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-4">Poziomy lojalnosci</h2>
            <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              Im wiecej punktow zbierzesz, tym wyzszy poziom osiagniesz. Kazdy poziom daje dodatkowe
              korzysci i bonusy.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {tiers.map((tier) => {
                const TierIcon = tier.icon
                return (
                  <Card key={tier.name} className={`border-2 ${tier.color}`}>
                    <CardHeader className="text-center pb-2">
                      <div className="mx-auto mb-2">
                        <TierIcon className="w-10 h-10" />
                      </div>
                      <CardTitle className="text-xl">{tier.name}</CardTitle>
                      <p className="text-sm opacity-80">
                        {tier.maxPoints
                          ? `${tier.minPoints} - ${tier.maxPoints} pkt`
                          : `${tier.minPoints}+ pkt`}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {tier.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Available Rewards */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-4">Dostepne nagrody</h2>
            <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              Wymien swoje punkty na atrakcyjne rabaty i darmowe uslugi.
            </p>

            {rewards && rewards.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {rewards.map((reward) => (
                  <Card key={reward.id} className="overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <Gift className="w-8 h-8 text-primary" />
                        <Badge className="bg-primary/10 text-primary border-0">
                          <Coins className="w-3 h-3 mr-1" />
                          {reward.points_required} pkt
                        </Badge>
                      </div>
                      <h3 className="font-bold text-lg mb-2">{reward.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{reward.description}</p>
                      <div className="text-lg font-bold text-primary">
                        {reward.discount_percent
                          ? `-${reward.discount_percent}% rabatu`
                          : `-${reward.discount_amount} zl`}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Gift className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Aktualnie przygotowujemy nowe nagrody. Wracaj wkrotce!
                </p>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Zacznij zbierac punkty juz dzis!</h2>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Rejestracja jest bezplatna i zajmuje tylko minute. Dolacz do tysiecy zadowolonych
              klientow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/rejestracja"
                className="inline-flex items-center justify-center px-8 py-3 bg-background text-foreground rounded-lg font-medium hover:bg-background/90 transition-colors"
              >
                Zaloz konto
              </Link>
              <Link
                href="/#kontakt"
                className="inline-flex items-center justify-center px-8 py-3 border border-primary-foreground/30 rounded-lg font-medium hover:bg-primary-foreground/10 transition-colors"
              >
                Skontaktuj sie z nami
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
