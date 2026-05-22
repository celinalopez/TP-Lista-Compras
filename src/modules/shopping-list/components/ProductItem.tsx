import type { Product } from '../types';
import { useToggleDone, useDeleteProduct } from '../hooks/useProducts';

interface ProductItemProps {
  product: Product;
}

const ProductItem = ({ product }: ProductItemProps) => {
  const toggleDone = useToggleDone();
  const deleteProductMutation = useDeleteProduct();

  const handleToggle = () => {
    toggleDone.mutate({ id: product.id, done: !product.done });
  };

  const handleDelete = () => {
    deleteProductMutation.mutate(product.id);
  };

  return (
    <li style={{ ...styles.item, opacity: product.done ? 0.6 : 1 }}>
      <label style={styles.label}>
        <input
          type="checkbox"
          checked={product.done}
          onChange={handleToggle}
          style={styles.checkbox}
        />
        <span style={{ ...styles.name, textDecoration: product.done ? 'line-through' : 'none' }}>
          {product.name}
        </span>
        <span style={styles.quantity}>
          {product.quantity} {product.unit}
        </span>
      </label>
      <button
        onClick={handleDelete}
        style={styles.deleteBtn}
        disabled={deleteProductMutation.isPending}
        title="Eliminar producto"
      >
        X
      </button>
    </li>
  );
};

const styles: Record<string, React.CSSProperties> = {
  item: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    marginBottom: '8px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
    transition: 'opacity 0.2s',
  },
  label: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer',
    flex: 1,
  },
  checkbox: {
    width: '18px',
    height: '18px',
    cursor: 'pointer',
  },
  name: {
    fontSize: '15px',
    fontWeight: 500,
    color: '#2d3748',
    flex: 1,
  },
  quantity: {
    fontSize: '13px',
    color: '#718096',
    backgroundColor: '#edf2f7',
    padding: '2px 8px',
    borderRadius: '12px',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '18px',
    marginLeft: '12px',
    padding: '4px',
    borderRadius: '6px',
  },
};

export default ProductItem;
