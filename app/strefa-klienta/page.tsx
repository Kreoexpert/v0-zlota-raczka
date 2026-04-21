import { getUser } from '@/lib/auth'
import { sql, queryOne, queryMany } from '@/lib/db'
import { redirect } from 'next/navigation'
import { ClientDashboard } from '@/components/client-dashboard'

export const metadata = {
  title: 'Strefa Klienta | DAMBUD TEAM Warszawa',
  description: 'Zarządzaj swoimi zleceniami i punktami lojalnościowymi w DAMBUD TEAM Warszawa.',
  robots: {
    index: false,
    follow: false,
  },
}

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
  service_type: string
  description: string | null
  status: string
  total_amount: number | null
  scheduled_date: string | null
  created_at: string
}

interface LoyaltyTransaction {
  id: string
  points: number
  transaction_type: string
  description: string | null
  created_at: string
}

interface LoyaltyReward {
  id: string
  name: string
  description: string | null
  points_required: number
  discount_percent: number | null
  discount_amount: number | null
  is_active: boolean
}

interface UserReward {
  id: string
  status: string
  created_at: string
  reward_id: string
}

export default async function StrefaKlientaPage() {
  const user = await getUser()

  if (!user) {
    redirect('/auth/logowanie')
  }

  // Fetch user profile
  const profile = await queryOne<Profile>(
    sql`SELECT * FROM profiles WHERE id = ${user.id}`
  )

  // Fetch user orders
  const orders = await queryMany<Order>(
    sql`SELECT * FROM orders WHERE user_id = ${user.id} ORDER BY created_at DESC`
  )

  // Fetch loyalty transactions
  const loyaltyTransactions = await queryMany<LoyaltyTransaction>(
    sql`SELECT * FROM loyalty_transactions WHERE user_id = ${user.id} ORDER BY created_at DESC LIMIT 10`
  )

  // Fetch available rewards
  const rewards = await queryMany<LoyaltyReward>(
    sql`SELECT * FROM loyalty_rewards WHERE is_active = true ORDER BY points_required ASC`
  )

  // Fetch user's claimed rewards with reward details
  const userRewardsRaw = await queryMany<UserReward & { reward_name: string; reward_description: string | null; reward_points_required: number; reward_discount_percent: number | null; reward_discount_amount: number | null }>(
    sql`SELECT ur.*, lr.name as reward_name, lr.description as reward_description, lr.points_required as reward_points_required, lr.discount_percent as reward_discount_percent, lr.discount_amount as reward_discount_amount 
        FROM user_rewards ur 
        JOIN loyalty_rewards lr ON ur.reward_id = lr.id 
        WHERE ur.user_id = ${user.id} 
        ORDER BY ur.created_at DESC`
  )

  // Transform userRewards to match expected format
  const userRewards = userRewardsRaw.map(ur => ({
    id: ur.id,
    status: ur.status,
    created_at: ur.created_at,
    loyalty_rewards: {
      id: ur.reward_id,
      name: ur.reward_name,
      description: ur.reward_description,
      points_required: ur.reward_points_required,
      discount_percent: ur.reward_discount_percent,
      discount_amount: ur.reward_discount_amount,
    }
  }))

  return (
    <ClientDashboard
      user={{ id: user.id, email: user.email }}
      profile={profile}
      orders={orders}
      loyaltyTransactions={loyaltyTransactions}
      rewards={rewards}
      userRewards={userRewards}
    />
  )
}
