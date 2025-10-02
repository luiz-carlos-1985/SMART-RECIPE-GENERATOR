import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <meta name="theme-color" content="#f97316" />
        <meta name="description" content="ChefAI Kitchen - Smart Recipe Generator from Your Fridge" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}