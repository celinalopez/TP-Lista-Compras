import { useAuthStore } from '../../auth/store/authStore';
import { useProducts } from '../hooks/useProducts';
import ProductForm from './ProductForm';
import ProductItem from './ProductItem';

const ShoppingListPage = () => {
  const { user, logout } = useAuthStore();
  const { data: products, isLoading, isError } = useProducts();

  const pending = products?.filter((p) => !p.done) ?? [];
  const bought = products?.filter((p) => p.done) ?? [];

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <h1 style={styles.title}>🛒 Lista de Compras</h1>
        <div style={styles.userInfo}>
          <span style={styles.email}>{user?.email}</span>
          <button onClick={logout} style={styles.logoutBtn}>
            Salir
          </button>
        </div>
      </header>

      <main style={styles.main}>
        {/* Formulario para agregar productos */}
        <ProductForm />

        {/* Estado de carga o error */}
        {isLoading && <p style={styles.info}>Cargando productos...</p>}
        {isError && <p style={styles.errorMsg}>Error al cargar los productos. ¿Está corriendo json-server?</p>}

        {/* Pendientes */}
        {!isLoading && !isError && (
          <>
            <section>
              <h2 style={styles.sectionTitle}>
                Pendientes <span style={styles.badge}>{pending.length}</span>
              </h2>
              {pending.length === 0 ? (
                <p style={styles.emptyMsg}>¡No hay productos pendientes! 🎉</p>
              ) : (
                <ul style={styles.list}>
                  {pending.map((product) => (
                    <ProductItem key={product.id} product={product} />
                  ))}
                </ul>
              )}
            </section>

            {/* Comprados */}
            {bought.length > 0 && (
              <section style={{ marginTop: '24px' }}>
                <h2 style={styles.sectionTitle}>
                  Comprados <span style={{ ...styles.badge, backgroundColor: '#68d391' }}>{bought.length}</span>
                </h2>
                <ul style={styles.list}>
                  {bought.map((product) => (
                    <ProductItem key={product.id} product={product} />
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f0f4f8',
  },
  header: {
    backgroundColor: '#2b6cb0',
    color: '#fff',
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  },
  title: {
    margin: 0,
    fontSize: '22px',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  },
  email: {
    fontSize: '13px',
    opacity: 0.85,
  },
  logoutBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    color: '#fff',
    border: '1px solid rgba(255,255,255,0.4)',
    borderRadius: '8px',
    padding: '6px 14px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: 600,
  },
  main: {
    maxWidth: '640px',
    margin: '0 auto',
    padding: '28px 16px',
  },
  sectionTitle: {
    fontSize: '16px',
    fontWeight: 700,
    color: '#4a5568',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  badge: {
    backgroundColor: '#fc8181',
    color: '#fff',
    borderRadius: '12px',
    padding: '2px 10px',
    fontSize: '13px',
    fontWeight: 700,
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  info: {
    color: '#718096',
    textAlign: 'center',
  },
  errorMsg: {
    color: '#e53e3e',
    backgroundColor: '#fff5f5',
    padding: '12px',
    borderRadius: '8px',
    textAlign: 'center',
  },
  emptyMsg: {
    color: '#718096',
    fontSize: '14px',
    padding: '12px',
    textAlign: 'center',
  },
};

export default ShoppingListPage;
