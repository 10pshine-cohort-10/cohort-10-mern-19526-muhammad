import { Toaster } from 'react-hot-toast';
import AppRoutes from './routes/AppRoutes';
export default function App() {
  return (
    <>
      <AppRoutes />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2800,
          style: { borderRadius: '12px', fontSize: '13px' },
        }}
      />
    </>
  );
}
