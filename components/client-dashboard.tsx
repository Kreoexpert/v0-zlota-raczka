'use client'

import React from "react"

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import type { User } from '@supabase/supabase-js'
import {
  ArrowLeft,
  LogOut,
  Package,
  Gift,
  Star,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Coins,
  Award,
  History,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'

interface Profile {
  id: string
  full_name: string | null
  phone: string | null
  loyalty_points: number
  total_spent: number
  created_at: string
}

interface Order {
  id: string
  order_number: string
  service_type: string
  description: string | null
  status: string
  price: number | null
  scheduled_date: string | null
  created_at: string
}

interface LoyaltyTransaction {
  id: string
  points: number
  type: string
  description: string | null
  created_at: string
}

interface LoyaltyReward {
  id: string
  name: string
  description: string | null
  points_required: number
  discount_type: string | null
  discount_value: number | null
}

interface UserReward {
  id: string
  is_used: boolean
  used_at: string | null
  code: string
  created_at: string
  loyalty_rewards: LoyaltyReward
}

interface ClientDashboardProps {
  user: User
  profile: Profile | null
  orders: Order[]
  loyaltyTransactions: LoyaltyTransaction[]
  rewards: LoyaltyReward[]
  userRewards: UserReward[]
}

const statusConfig: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  nowe: { label: 'Nowe', icon: Clock, color: 'bg-yellow-100 text-yellow-800' },
  w_realizacji: { label: 'W realizacji', icon: AlertCircle, color: 'bg-orange-100 text-orange-800' },
  zakonczone: { label: 'Zakonczone', icon: CheckCircle, color: 'bg-green-100 text-green-800' },
  anulowane: { label: 'Anulowane', icon: XCircle, color: 'bg-red-100 text-red-800' },
  pending: { label: 'Oczekujace', icon: Clock, color: 'bg-yellow-100 text-yellow-800' },
  confirmed: { label: 'Potwierdzone', icon: CheckCircle, color: 'bg-blue-100 text-blue-800' },
  in_progress: { label: 'W realizacji', icon: AlertCircle, color: 'bg-orange-100 text-orange-800' },
  completed: { label: 'Zakonczone', icon: CheckCircle, color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Anulowane', icon: XCircle, color: 'bg-red-100 text-red-800' },
}

export function ClientDashboard({
  user,
  profile,
  orders,
  loyaltyTransactions,
  rewards,
  userRewards,
}: ClientDashboardProps) {
  const router = useRouter()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const loyaltyPoints = profile?.loyalty_points || 0
  const nextTierPoints = loyaltyPoints < 500 ? 500 : loyaltyPoints < 1500 ? 1500 : 3000
  const currentTier =
    loyaltyPoints >= 3000 ? 'Zloty' : loyaltyPoints >= 1500 ? 'Srebrny' : loyaltyPoints >= 500 ? 'Brazowy' : 'Startowy'
  const progressToNextTier = Math.min((loyaltyPoints / nextTierPoints) * 100, 100)

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-background border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Powrot do strony glownej
            </Link>
            <Button variant="outline" onClick={handleLogout} disabled={isLoggingOut} className="gap-2 bg-transparent">
              <LogOut className="w-4 h-4" />
              {isLoggingOut ? 'Wylogowywanie...' : 'Wyloguj sie'}
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Witaj, {profile?.full_name || user.email?.split('@')[0]}!
          </h1>
          <p className="text-muted-foreground">Zarzadzaj swoimi zleceniami i punktami lojalnosciowymi</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Coins className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Punkty</p>
                  <p className="text-2xl font-bold">{loyaltyPoints}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-yellow-100 rounded-full">
                  <Award className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Poziom</p>
                  <p className="text-2xl font-bold">{currentTier}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <Package className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Zlecenia</p>
                  <p className="text-2xl font-bold">{orders.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-full">
                  <Gift className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Nagrody</p>
                  <p className="text-2xl font-bold">{userRewards.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress to next tier */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Postep do nastepnego poziomu</span>
              <span className="text-sm text-muted-foreground">
                {loyaltyPoints} / {nextTierPoints} pkt
              </span>
            </div>
            <Progress value={progressToNextTier} className="h-3" />
            <p className="text-sm text-muted-foreground mt-2">
              Jeszcze {nextTierPoints - loyaltyPoints} punktow do kolejnego poziomu!
            </p>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
            <TabsTrigger value="orders" className="gap-2">
              <Package className="w-4 h-4" />
              Zlecenia
            </TabsTrigger>
            <TabsTrigger value="rewards" className="gap-2">
              <Gift className="w-4 h-4" />
              Nagrody
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <History className="w-4 h-4" />
              Historia
            </TabsTrigger>
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Twoje zlecenia</CardTitle>
                <CardDescription>Historia i status Twoich zlecen</CardDescription>
              </CardHeader>
              <CardContent>
                {orders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Nie masz jeszcze zadnych zlecen</p>
                    <Link href="/#kontakt">
                      <Button className="mt-4">Zloz pierwsze zlecenie</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => {
                      const status = statusConfig[order.status] || statusConfig.pending
                      const StatusIcon = status.icon
                      return (
                        <div
                          key={order.id}
                          className="flex items-center justify-between p-4 border rounded-lg"
                        >
                          <div className="flex items-center gap-4">
                            <div className="p-2 bg-muted rounded-lg">
                              <Package className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-medium">{order.service_type}</p>
                              <p className="text-sm text-muted-foreground">
                                {order.description || 'Brak opisu'}
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {new Date(order.created_at).toLocaleDateString('pl-PL')}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge className={status.color}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {status.label}
                            </Badge>
                            {order.price && (
                              <p className="text-sm font-medium mt-2">{order.price} zl</p>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Rewards Tab */}
          <TabsContent value="rewards">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Dostepne nagrody</CardTitle>
                  <CardDescription>Wymien punkty na znizki i bonusy</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {rewards.map((reward) => {
                      const canAfford = loyaltyPoints >= reward.points_required
                      return (
                        <div
                          key={reward.id}
                          className={`p-4 border rounded-lg ${canAfford ? 'border-primary' : 'opacity-60'}`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">{reward.name}</h4>
                            <Badge variant={canAfford ? 'default' : 'secondary'}>
                              {reward.points_required} pkt
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">{reward.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-primary">
                              {reward.discount_type === 'percentage'
                                ? `-${reward.discount_value}%`
                                : `-${reward.discount_value} zl`}
                            </span>
                            <Button size="sm" disabled={!canAfford}>
                              {canAfford ? 'Odbierz' : 'Za malo punktow'}
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Twoje nagrody</CardTitle>
                  <CardDescription>Odebrane nagrody i kupony</CardDescription>
                </CardHeader>
                <CardContent>
                  {userRewards.length === 0 ? (
                    <div className="text-center py-8">
                      <Gift className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground">Nie masz jeszcze zadnych nagrod</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {userRewards.map((ur) => (
                        <div key={ur.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div>
                            <p className="font-medium text-sm">{ur.loyalty_rewards?.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(ur.created_at).toLocaleDateString('pl-PL')}
                            </p>
                          </div>
                          <Badge variant={ur.is_used ? 'secondary' : 'default'}>
                            {ur.is_used ? 'Wykorzystana' : 'Aktywna'}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>Historia punktow</CardTitle>
                <CardDescription>Zdobyte i wydane punkty lojalnosciowe</CardDescription>
              </CardHeader>
              <CardContent>
                {loyaltyTransactions.length === 0 ? (
                  <div className="text-center py-12">
                    <Star className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Brak historii transakcji</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {loyaltyTransactions.map((tx) => (
                      <div key={tx.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded-full ${tx.points > 0 ? 'bg-green-100' : 'bg-red-100'}`}
                          >
                            {tx.points > 0 ? (
                              <Star className="w-4 h-4 text-green-600" />
                            ) : (
                              <Gift className="w-4 h-4 text-red-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{tx.description}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(tx.created_at).toLocaleDateString('pl-PL')}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`font-bold ${tx.points > 0 ? 'text-green-600' : 'text-red-600'}`}
                        >
                          {tx.points > 0 ? '+' : ''}
                          {tx.points} pkt
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
