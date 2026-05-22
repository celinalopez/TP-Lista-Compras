import { useState, type FormEvent } from 'react';
import { useCreateProduct } from '../hooks/useProducts';

const UNITS = ['kg', 'g', 'litros', 'ml', 'unidades', 'paquetes', 'cajas'];

const ProductForm = () => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState<number>(1);
  const [unit, setUnit] = useState('unidades');

  const createProduct = useCreateProduct();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    createProduct.mutate(
      { name: name.trim(), quantity, unit, done: false },
      {
        onSuccess: () => {
          setName('');
          setQuantity(1);
          setUnit('unidades');
        },
      }
    );
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Nombre del producto"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={styles.input}
        required
      />
      <input
        type="number"
        min={1}
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        style={{ ...styles.input, width: '80px' }}
        required
      />
      <select
        value={unit}
        onChange={(e) => setUnit(e.target.value)}
        style={styles.select}
      >
        {UNITS.map((u) => (
          <option key={u} value={u}>{u}</option>
        ))}
      </select>
      <button type="submit" style={styles.button} disabled={createProduct.isPending}>
        {createProduct.isPending ? 'Agregando...' : '+ Agregar'}
      </button>
    </form>
  );
};

const styles: Record<string, React.CSSProperties> = {
  form: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    marginBottom: '28px',
    backgroundColor: '#fff',
    padding: '16px',
    borderRadius: '10px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
  },
  input: {
    padding: '9px 12px',
    borderRadius: '8px',
    border: '1px solid #cbd5e0',
    fontSize: '14px',
    flex: 1,
    minWidth: '140px',
  },
  select: {
    padding: '9px 12px',
    borderRadius: '8px',
    border: '1px solid #cbd5e0',
    fontSize: '14px',
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#48bb78',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '9px 18px',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
};

export default ProductForm;
