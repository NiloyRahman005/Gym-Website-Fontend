import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useGetProductsQuery, useDeleteProductMutation } from '@/store/api/gymApi';
import { Loader2, Trash2 } from 'lucide-react';

export default function ProductList() {
  const { data: products = [], isLoading, error } = useGetProductsQuery();
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 p-4">
        Error loading products. Make sure your Laravel backend is running.
      </div>
    );
  }

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id).unwrap();
        alert('Product deleted successfully');
      } catch (err) {
        alert('Failed to delete product');
      }
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((product) => (
        <Card key={product.id}>
          <CardHeader>
            <CardTitle>{product.name}</CardTitle>
          </CardHeader>
          <CardContent>
            {product.image && (
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-48 object-cover rounded mb-4"
              />
            )}
            <p className="text-sm text-gray-600 mb-3">{product.description}</p>
            <p className="text-lg font-bold mb-4">৳{product.price}</p>
            <Button
              onClick={() => handleDelete(product.id)}
              disabled={isDeleting}
              variant="destructive"
              size="sm"
              className="w-full"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
