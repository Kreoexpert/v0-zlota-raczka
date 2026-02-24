"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, HelpCircle } from "lucide-react"

const faqs = [
  {
    question: "Jaki jest czas oczekiwania na wizytę?",
    answer: "Staramy się reagować jak najszybciej. W przypadku pilnych awarii jesteśmy w stanie przyjechać tego samego dnia lub w ciągu 24 godzin. Standardowe zlecenia realizujemy zazwyczaj w ciągu 2-3 dni roboczych."
  },
  {
    question: "Czy udzielacie gwarancji na wykonane prace?",
    answer: "Tak, na wszystkie wykonane przez nas prace udzielamy gwarancji. Długość gwarancji zależy od rodzaju usługi - zazwyczaj wynosi od 12 do 24 miesięcy. Szczegóły ustalamy indywidualnie."
  },
  {
    question: "Jakie są koszty dojazdu?",
    answer: "W granicach Warszawy dojazd jest bezpłatny. W przypadku miejscowości w promieniu 30 km od centrum Warszawy doliczamy symboliczną opłatę za dojazd, którą ustalamy indywidualnie."
  },
  {
    question: "Czy wystawiacie faktury VAT?",
    answer: "Tak, wystawiamy faktury VAT dla firm oraz rachunki dla osób prywatnych. Fakturę możemy wystawić na miejscu lub przesłać elektronicznie na podany adres email."
  },
  {
    question: "Czy mogę zamówić kilka usług jednocześnie?",
    answer: "Oczywiście! Zachęcamy do łączenia usług - dzięki temu oszczędzasz czas i pieniądze. Przy większych zleceniach oferujemy atrakcyjne rabaty."
  },
  {
    question: "Czy przynosicie własne narzędzia i materiały?",
    answer: "Tak, przyjeżdżamy w pełni wyposażeni w profesjonalne narzędzia. Podstawowe materiały eksploatacyjne mamy ze sobą. W przypadku potrzeby zakupu specjalistycznych materiałów, ustalamy to wcześniej z klientem."
  },
  {
    question: "Jak mogę zapłacić za usługę?",
    answer: "Akceptujemy płatności gotówką, kartą płatniczą oraz przelewem bankowym. W przypadku większych zleceń możliwa jest płatność w ratach - ustalamy to indywidualnie."
  },
  {
    question: "Czy pracujecie w weekendy?",
    answer: "Tak, pracujemy również w soboty. W przypadku pilnych awarii jesteśmy dostępni także w niedziele i święta - wiąże się to z dodatkową opłatą za pracę w godzinach nietypowych."
  }
]

interface FaqSectionProps {
  title?: string
  description?: string
}

export function FaqSection({ title, description }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-16 md:py-24 bg-zinc-900/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <HelpCircle className="h-4 w-4" />
            <span className="text-sm font-medium">FAQ</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {title || <>Najczęściej zadawane <span className="text-primary">pytania</span></>}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {description || "Znajdź odpowiedzi na najpopularniejsze pytania. Jeśli nie znajdziesz tu odpowiedzi, skontaktuj się z nami."}
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-zinc-800/50 rounded-xl overflow-hidden border border-zinc-700/50"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-zinc-800/80 transition-colors"
              >
                <span className="font-medium text-foreground pr-4">{faq.question}</span>
                <ChevronDown 
                  className={`h-5 w-5 text-primary shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-muted-foreground border-t border-zinc-700/50 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
