import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ClientDashboard } from '@/components/client-dashboard'

export const metadata = {
  title: 'Strefa Klienta | Złota Rączka Warszawa',
  description: 'Zarządzaj swoimi zleceniami i punktami lojalnościowymi w Złotej Rączce Warszawa.',
  robots: {
    index: false,
    follow: false,
  },
}

export default async function StrefaKlientaPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/logowanie')
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  // Fetch user orders
  const { data: orders } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  // Fetch loyalty transactions
  const { data: loyaltyTransactions } = await supabase
    .from('loyalty_transactions')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(10)

  // Fetch available rewards
  const { data: rewards } = await supabase
    .from('loyalty_rewards')
    .select('*')
    .eq('is_active', true)
    .order('points_required', { ascending: true })

  // Fetch user's claimed rewards
  const { data: userRewards } = await supabase
    .from('user_rewards')
    .select('*, loyalty_rewards(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <ClientDashboard
      user={user}
      profile={profile}
      orders={orders || []}
      loyaltyTransactions={loyaltyTransactions || []}
      rewards={rewards || []}
      userRewards={userRewards || []}
    />
  )
}
