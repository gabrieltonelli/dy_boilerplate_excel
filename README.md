This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Despliegue

### Railway (Recomendado)
1. Conecta tu repositorio.
2. Agrega una **Volume** y móntala en `/app/data` para que los cambios en el Excel persistan.
3. Configura las variables de entorno en el panel de Railway.

### Netlify
1. Conecta tu repositorio.
2. Nota: Netlify tiene un sistema de archivos efímero. Los cambios en el Excel no persistirán a menos que uses una base de datos externa o un servicio de almacenamiento como S3 y adaptes el `excel.ts`.

## Personalización

Para agregar nuevos campos, simplemente edita la primera fila de tu archivo Excel. El sistema detectará automáticamente las nuevas columnas y generará los campos en los formularios.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
