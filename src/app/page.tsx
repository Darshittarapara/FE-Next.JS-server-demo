import { getTodos } from '@/app/actions/todo';
import TodoManager from '@/components/TodoManager';

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams; // Next.js 15 searchParams is a promise
  
  const search = typeof params.search === 'string' ? params.search : undefined;
  const status = typeof params.status === 'string' ? params.status : undefined;

  const { data, success, error } = await getTodos({ search, status });

  return (
    <main className="min-h-screen bg-base-100 py-8">
      {!success ? (
        <div className="container mx-auto p-4 max-w-5xl">
          <div className="alert alert-error">
            <span>{error || 'Failed to load todos from the server.'}</span>
          </div>
        </div>
      ) : (
        <TodoManager todos={data || []} />
      )}
    </main>
  );
}
