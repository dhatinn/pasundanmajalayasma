## Petunjuk koneksi Supabase

1. Tambahkan variabel environment ke file `.env.local` di root proyek:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

2. Install library Supabase:

```powershell
npm install @supabase/supabase-js
```

3. Contoh pemakaian di aplikasi Next.js (ganti path jika perlu):

```ts
import { supabase } from '@/lib/supabaseClient'

export async function getData() {
	const { data, error } = await supabase.from('your_table').select('*')
	if (error) throw error
	return data
}
```

4. Lokasi file klien Supabase: `src/lib/supabaseClient.ts`.

Jika Anda ingin, saya bisa menjalankan `npm install` untuk menambahkan dependency sekarang.

