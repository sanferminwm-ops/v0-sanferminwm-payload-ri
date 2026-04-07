import { redirect } from 'next/navigation'

// Temporarily redirect to under-construction page
// Remove this redirect when the site is ready
export default function HomePage() {
  redirect('/under-construction')
}
