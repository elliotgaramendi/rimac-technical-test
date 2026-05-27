import { Helmet } from 'react-helmet-async'

export function HomePage() {
  return (
    <main>
      <Helmet>
        <title>Seguro Salud Flexible | RIMAC</title>
        <meta
          name="description"
          content="Cotiza tu seguro de salud flexible RIMAC de forma rápida y sencilla."
        />
      </Helmet>
      <h1>Home</h1>
    </main>
  )
}
