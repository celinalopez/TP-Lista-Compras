import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage, PrivateRoute } from '../modules/auth';
import { ShoppingListPage } from '../modules/shopping-list';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta pública */}
        <Route path="/login" element={<LoginPage />} />

        {/* PrivateRoute */}
        <Route element={<PrivateRoute />}>
          <Route path="/shopping-list" element={<ShoppingListPage />} />
        </Route>

        {/* Cualquier otra ruta redirige a /shopping-list */}
        <Route path="*" element={<Navigate to="/shopping-list" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
