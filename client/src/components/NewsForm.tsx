import { useState, useEffect, FormEvent, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCategories, createNews, updateNews } from '../api';
import type { Category, NewsArticle } from '../types';

interface Props {
  existing?: NewsArticle;
}

type MediaTab = 'image' | 'video' | 'audio' | 'none';

export default function NewsForm({ existing }: Props) {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [title, setTitle] = useState(existing?.title ?? '');
  const [summary, setSummary] = useState(existing?.summary ?? '');
  const [content, setContent] = useState(existing?.content ?? '');
  const [categoryId, setCategoryId] = useState<string>(existing?.category_id?.toString() ?? '');
  const [isBreaking, setIsBreaking] = useState(existing?.is_breaking ?? false);
  const [isPublished, setIsPublished] = useState(existing?.is_published ?? true);
  const [mediaTab, setMediaTab] = useState<MediaTab>(existing?.media_type ?? 'none');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  const handleFile = (f: File) => {
    setFile(f);
    if (f.type.startsWith('image/')) setPreview(URL.createObjectURL(f));
    else setPreview(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('Title and content are required.');
      return;
    }
    setError('');
    setSubmitting(true);

    const form = new FormData();
    form.append('title', title);
    form.append('content', content);
    form.append('summary', summary);
    form.append('category_id', categoryId);
    form.append('is_breaking', String(isBreaking));
    form.append('is_published', String(isPublished));
    if (file && mediaTab !== 'none') form.append(mediaTab, file);

    try {
      if (existing) {
        await updateNews(existing.id, form);
      } else {
        await createNews(form);
      }
      navigate('/dashboard/news');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setError(msg || 'Failed to save article.');
    } finally {
      setSubmitting(false);
    }
  };

  const mediaTabs: { key: MediaTab; label: string; icon: string }[] = [
    { key: 'none', label: 'No Media', icon: '—' },
    { key: 'image', label: 'Image', icon: '🖼️' },
    { key: 'video', label: 'Video', icon: '🎬' },
    { key: 'audio', label: 'Audio / Voice', icon: '🎙️' },
  ];

  const acceptMap: Record<MediaTab, string> = {
    none: '',
    image: 'image/jpeg,image/png,image/webp,image/gif',
    video: 'video/mp4,video/webm,video/ogg,video/quicktime',
    audio: 'audio/mpeg,audio/ogg,audio/wav,audio/mp4,audio/webm',
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded px-4 py-3">
          {error}
        </div>
      )}

      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          className="input-field text-lg font-serif"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Enter article headline…"
          required
        />
      </div>

      {/* Summary */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Summary / Subheadline</label>
        <textarea
          className="input-field resize-none"
          rows={2}
          value={summary}
          onChange={e => setSummary(e.target.value)}
          placeholder="Brief description shown on the homepage…"
        />
      </div>

      {/* Category + flags row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select
            className="input-field"
            value={categoryId}
            onChange={e => setCategoryId(e.target.value)}
          >
            <option value="">— Select category —</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col justify-end">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isBreaking}
              onChange={e => setIsBreaking(e.target.checked)}
              className="w-4 h-4 accent-brand"
            />
            <span className="text-sm font-medium text-gray-700">
              🚨 Mark as Breaking News
            </span>
          </label>
          <p className="text-xs text-gray-400 mt-0.5 ml-6">Displays in ticker & pinned feed</p>
        </div>

        <div className="flex flex-col justify-end">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={e => setIsPublished(e.target.checked)}
              className="w-4 h-4 accent-brand"
            />
            <span className="text-sm font-medium text-gray-700">Publish immediately</span>
          </label>
          <p className="text-xs text-gray-400 mt-0.5 ml-6">Uncheck to save as draft</p>
        </div>
      </div>

      {/* Media upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Media</label>
        <div className="flex gap-2 mb-3">
          {mediaTabs.map(tab => (
            <button
              key={tab.key}
              type="button"
              onClick={() => { setMediaTab(tab.key); setFile(null); setPreview(null); }}
              className={`px-3 py-1.5 text-sm rounded border transition-colors ${
                mediaTab === tab.key
                  ? 'bg-brand text-white border-brand'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-brand'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {mediaTab !== 'none' && (
          <div>
            <div
              className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-brand transition-colors"
              onClick={() => fileRef.current?.click()}
            >
              {preview ? (
                <img src={preview} alt="Preview" className="max-h-40 mx-auto rounded" />
              ) : file ? (
                <p className="text-sm text-gray-600">📎 {file.name}</p>
              ) : (
                <>
                  <p className="text-3xl mb-2">
                    {mediaTab === 'image' ? '🖼️' : mediaTab === 'video' ? '🎬' : '🎙️'}
                  </p>
                  <p className="text-sm text-gray-500">
                    Click to upload {mediaTab === 'audio' ? 'audio / voice recording' : mediaTab}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {mediaTab === 'image' && 'JPG, PNG, WebP, GIF'}
                    {mediaTab === 'video' && 'MP4, WebM, MOV — up to 500 MB'}
                    {mediaTab === 'audio' && 'MP3, WAV, OGG, M4A — voice recordings welcome'}
                  </p>
                </>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept={acceptMap[mediaTab]}
              className="hidden"
              onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
            {existing && !file && (
              <p className="text-xs text-gray-500 mt-1">
                Leave empty to keep existing media.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Content <span className="text-red-500">*</span>
        </label>
        <textarea
          className="input-field resize-none font-serif"
          rows={18}
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Write the full article body here…"
          required
        />
      </div>

      {/* Submit */}
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? 'Saving…' : existing ? 'Update Article' : 'Publish Article'}
        </button>
        <button
          type="button"
          onClick={() => navigate('/dashboard/news')}
          className="btn-secondary"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
