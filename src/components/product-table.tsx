import type { Product } from '@/types/product';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProductTableProps {
  products: Product[];
}

export function ProductTable({ products }: ProductTableProps) {
  const getBadgeVariant = (stock: number) => {
    if (stock === 0) return 'destructive';
    if (stock < 50) return 'secondary';
    return 'default';
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Productos en Bodega</CardTitle>
        <CardDescription>
          Una lista de todos los productos actualmente en inventario.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg overflow-hidden">
          <div className="relative w-full overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px] font-semibold">Nombre</TableHead>
                  <TableHead className="font-semibold">Descripción</TableHead>
                  <TableHead className="text-right w-[120px] font-semibold">Precio (USD)</TableHead>
                  <TableHead className="text-right w-[120px] font-semibold">Existencias (unidades)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.length > 0 ? (
                  products.sort((a, b) => a.nombre.localeCompare(b.nombre)).map((product) => (
                    <TableRow key={product.id_producto}>
                      <TableCell className="font-medium">{product.nombre}</TableCell>
                      <TableCell className="text-muted-foreground max-w-sm truncate">{product.descripcion}</TableCell>
                      <TableCell className="text-right font-mono">
                        ${parseFloat(product.precio).toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant={getBadgeVariant(product.existencias)} className="text-sm">
                          {product.existencias}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">
                      No se encontraron productos.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
