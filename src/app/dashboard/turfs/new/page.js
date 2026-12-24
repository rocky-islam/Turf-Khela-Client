import PrivateRoute from '@/components/PrivateRoute';
import TurfForm from '@/components/TurfForm';

export default function NewTurfPage() {
  return (
    <PrivateRoute roles={['owner']}>
      <h1 className="mb-6 text-3xl sm:text-4xl">Add a turf</h1>
      <TurfForm />
    </PrivateRoute>
  );
}
