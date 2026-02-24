import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'

export default function Page() {
  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      <div className="container mx-auto px-4 py-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Powrót do strony głównej
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Card className="border-0 shadow-xl text-center">
            <CardHeader className="pb-2">
              <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <CardTitle className="text-2xl">Konto zostało utworzone!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-muted/50 rounded-lg p-4">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="font-medium">Sprawdź swoją skrzynkę email</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Wysłaliśmy Ci link aktywacyjny. Kliknij w niego, aby potwierdzić
                  swoje konto i zalogować się do Strefy Klienta.
                </p>
              </div>

              <div className="text-sm text-muted-foreground">
                <p>Nie widzisz emaila? Sprawdź folder spam lub poczekaj kilka minut.</p>
              </div>

              <div className="flex flex-col gap-3">
                <Link href="/auth/logowanie">
                  <Button className="w-full">Przejdź do logowania</Button>
                </Link>
                <Link href="/">
                  <Button variant="outline" className="w-full bg-transparent">
                    Wróć na stronę główną
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
