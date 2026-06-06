import { useAppDispatch, useAppSelector } from './useStore';
import { 
  useGetProductsQuery, 
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetMembershipsQuery,
  useCreateMembershipMutation
} from '../store/api/gymApi';

export const useGymProducts = () => {
  const { data: products = [], isLoading, error } = useGetProductsQuery();
  const [createProduct, createStatus] = useCreateProductMutation();
  const [updateProduct, updateStatus] = useUpdateProductMutation();
  const [deleteProduct, deleteStatus] = useDeleteProductMutation();

  return {
    products,
    isLoading,
    error,
    createProduct,
    updateProduct,
    deleteProduct,
    isCreating: createStatus.isLoading,
    isUpdating: updateStatus.isLoading,
    isDeleting: deleteStatus.isLoading,
  };
};

export const useGymMemberships = () => {
  const { data: memberships = [], isLoading, error } = useGetMembershipsQuery();
  const [createMembership, status] = useCreateMembershipMutation();

  return {
    memberships,
    isLoading,
    error,
    createMembership,
    isCreating: status.isLoading,
  };
};
