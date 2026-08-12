import './globals.css'
import { ToastProvider } from '@/components/Toast'

export const metadata = {
  title: 'Hatsun Curd — Set the Hatsun Way',
  description:
    'Hatsun Curd. Milked from grass-fed herds, set slow in clay, delivered fresh every morning.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-body bg-milk-100 text-pasture-900">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  )
}
