import type { Product } from '@/types/product';
import type { User } from '@/types/user';
import { ProductTable } from '@/components/product-table';
import { UserProfile } from '@/components/user-profile';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { PackageSearch, User as UserIcon } from 'lucide-react';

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

async function getUser(): Promise<{ user: User | null, error: string | null }> {
  try {
    const response = await fetch('https://authservicepoli-gqaza4fuefgwfeg7.westus2-01.azurewebsites.net/api/auth/users/b0ded503-11e6-46dc-9edb-acff52a6b26e', {
      cache: 'no-store', // To ensure we always get fresh data
      next: { revalidate: 0 }
    });

    if (!response.ok) {
      const errorBody = await response.text();
      return { user: null, error: `Error ${response.status}: ${response.statusText}. ${errorBody}` };
    }
    const user: User = await response.json();
    return { user, error: null };
  } catch (error) {
    if (error instanceof Error) {
      return { user: null, error: `Network or fetch error: ${error.message}` };
    }
    return { user: null, error: 'An unknown error occurred while fetching user data.' };
  }
}

export default async function Home() {
  const { products, error: productsError } = await getProducts();
  const { user, error: userError } = await getUser();

  return (
    <div className="flex justify-center items-start min-h-screen w-full">
      <main className="container mx-auto p-4 md:p-8 flex flex-col gap-8">
        <header className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-primary font-headline lg:text-5xl">
            Bodega
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Bienvenido al panel de visualización de productos de nuestra bodega.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {productsError ? (
              <Alert variant="destructive">
                <PackageSearch className="h-4 w-4" />
                <AlertTitle>Error de Conexión con Productos</AlertTitle>
                <AlertDescription>
                  No se pudieron cargar los productos. {productsError}
                </AlertDescription>
              </Alert>
            ) : (
              <ProductTable products={products} />
            )}
          </div>
          <div>
            {userError ? (
               <Alert variant="destructive">
                <UserIcon className="h-4 w-4" />
                <AlertTitle>Error de Conexión con Usuario</AlertTitle>
                <AlertDescription>
                  No se pudo cargar la información del usuario. {userError}
                </AlertDescription>
              </Alert>
            ) : user ? (
              <UserProfile user={user} />
            ) : (
               <Alert>
                  <UserIcon className="h-4 w-4" />
                  <AlertTitle>No se encontró al usuario</AlertTitle>
                  <AlertDescription>
                    No se pudo encontrar la información del usuario.
                  </AlertDescription>
                </Alert>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
