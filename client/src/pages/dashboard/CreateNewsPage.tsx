import NewsForm from '../../components/NewsForm';

export default function CreateNewsPage() {
  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="font-serif text-2xl font-bold text-gray-900">New Article</h1>
        <p className="text-gray-500 text-sm mt-1">Write and publish a news story</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <NewsForm />
      </div>
    </div>
  );
}
