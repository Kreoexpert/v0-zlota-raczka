"use client"

import { loadStripe } from "@stripe/stripe-js"
import {
  EmbeddedCheckout,
  EmbeddedCheckoutProvider,
} from "@stripe/react-stripe-js"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface StripeCheckoutEmbedProps {
  clientSecret: string
  onComplete: () => void
}

export default function StripeCheckoutEmbed({ clientSecret, onComplete }: StripeCheckoutEmbedProps) {
  return (
    <div className="stripe-checkout-wrapper" style={{ overflow: "visible", WebkitOverflowScrolling: "touch" }}>
      <EmbeddedCheckoutProvider
        stripe={stripePromise}
        options={{
          clientSecret,
          onComplete,
        }}
      >
        <EmbeddedCheckout className="min-h-[550px]" />
      </EmbeddedCheckoutProvider>
    </div>
  )
}
