import type { Product } from '@/types/product';
import { ProductTable } from '@/components/product-table';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { PackageSearch } from 'lucide-react';

async function getProducts(): Promise<{ products: Product[], error: string | null }> {
  try {
    const response = await fetch('https://bodega-525446826978.us-central1.run.app/bodega/productos', {
      cache: 'no-store', // To ensure we always get fresh data
      next: { revalidate: 0 }
    });

    if (!response.ok) {
      // Capture more specific error information
      const errorBody = await response.text();
      return { products: [], error: `Error ${response.status}: ${response.statusText}. ${errorBody}` };
    }
    const products: Product[] = await response.json();
    return { products, error: null };
  } catch (error) {
    if (error instanceof Error) {
        return { products: [], error: `Network or fetch error: ${error.message}` };
    }
    return { products: [], error: 'An unknown error occurred while fetching products.' };
  }
}

export default async function Home() {
  const { products, error } = await getProducts();

  return (
    <div className="flex justify-center items-start min-h-screen w-full">
      <main className="container mx-auto p-4 md:p-8 flex flex-col gap-8">
        <header className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-primary font-headline lg:text-5xl">
            Product Showcase
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Bienvenido al panel de visualización de productos de nuestra bodega.
          </p>
        </header>

        {error ? (
          <Alert variant="destructive">
            <PackageSearch className="h-4 w-4" />
            <AlertTitle>Error de Conexión</AlertTitle>
            <AlertDescription>
              No se pudieron cargar los productos. {error}
            </AlertDescription>
          </Alert>
        ) : (
          <ProductTable products={products} />
        )}
      </main>
    </div>
  );
}
