import PrivateRoute from '@/components/PrivateRoute';
import TurfForm from '@/components/TurfForm';

export default function NewTurfPage() {
  return (
    <PrivateRoute roles={['owner']}>
      <h1 className="page-title mb-6">Add a turf</h1>
      <TurfForm />
    </PrivateRoute>
  );
}
