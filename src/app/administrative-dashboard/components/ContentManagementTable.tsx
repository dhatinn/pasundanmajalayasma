import Icon from '@/components/ui/AppIcon';

interface ContentItem {
  id: number;
  title: string;
  type: 'news' | 'achievement' | 'event';
  status: 'published' | 'draft' | 'pending';
  author: string;
  date: string;
}

interface ContentManagementTableProps {
  items: ContentItem[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  onPublish: (id: number) => void;
}

const ContentManagementTable = ({ items, onEdit, onDelete, onPublish }: ContentManagementTableProps) => {
  const typeLabels = {
    news: 'Berita',
    achievement: 'Prestasi',
    event: 'Acara',
  };

  const statusConfig = {
    published: { label: 'Dipublikasi', color: 'bg-success/10 text-success' },
    draft: { label: 'Draft', color: 'bg-muted text-text-secondary' },
    pending: { label: 'Menunggu', color: 'bg-warning/10 text-warning' },
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 text-sm font-semibold text-text-primary">Judul</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-text-primary">Tipe</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-text-primary">Status</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-text-primary">Penulis</th>
            <th className="text-left py-3 px-4 text-sm font-semibold text-text-primary">Tanggal</th>
            <th className="text-right py-3 px-4 text-sm font-semibold text-text-primary">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-border hover:bg-surface transition-smooth">
              <td className="py-3 px-4">
                <p className="text-sm font-medium text-text-primary line-clamp-1">{item.title}</p>
              </td>
              <td className="py-3 px-4">
                <span className="text-sm text-text-secondary">{typeLabels[item.type]}</span>
              </td>
              <td className="py-3 px-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig[item.status].color}`}>
                  {statusConfig[item.status].label}
                </span>
              </td>
              <td className="py-3 px-4">
                <span className="text-sm text-text-secondary">{item.author}</span>
              </td>
              <td className="py-3 px-4">
                <span className="text-sm text-text-secondary">{item.date}</span>
              </td>
              <td className="py-3 px-4">
                <div className="flex items-center justify-end space-x-2">
                  <button
                    onClick={() => onEdit(item.id)}
                    className="p-2 text-primary hover:bg-primary/10 rounded-md transition-smooth"
                    title="Edit"
                  >
                    <Icon name="PencilSquareIcon" size={16} variant="outline" />
                  </button>
                  {item.status !== 'published' && (
                    <button
                      onClick={() => onPublish(item.id)}
                      className="p-2 text-success hover:bg-success/10 rounded-md transition-smooth"
                      title="Publikasi"
                    >
                      <Icon name="CheckCircleIcon" size={16} variant="outline" />
                    </button>
                  )}
                  <button
                    onClick={() => onDelete(item.id)}
                    className="p-2 text-error hover:bg-error/10 rounded-md transition-smooth"
                    title="Hapus"
                  >
                    <Icon name="TrashIcon" size={16} variant="outline" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ContentManagementTable;