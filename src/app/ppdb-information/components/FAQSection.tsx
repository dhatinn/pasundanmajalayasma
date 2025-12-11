'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

interface FAQSectionProps {
  className?: string;
}

export default function FAQSection({ className = '' }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>('Semua');

  const faqs: FAQ[] = [
    {
      category: 'Pendaftaran',
      question: 'Bagaimana cara mendaftar PPDB SMA 1 Pasundan Majalaya?',
      answer: 'Pendaftaran dilakukan secara online melalui portal PPDB resmi. Calon siswa perlu membuat akun, mengisi formulir pendaftaran, mengunggah dokumen persyaratan, dan memilih jalur pendaftaran yang sesuai.'
    },
    {
      category: 'Pendaftaran',
      question: 'Apakah bisa mendaftar lebih dari satu jalur?',
      answer: 'Tidak, setiap calon siswa hanya dapat memilih satu jalur pendaftaran (Prestasi, Zonasi, atau Afirmasi). Pilih jalur yang paling sesuai dengan kondisi dan kualifikasi Anda.'
    },
    {
      category: 'Biaya',
      question: 'Berapa biaya pendaftaran PPDB?',
      answer: 'Biaya pendaftaran sebesar Rp 250.000 yang dapat dibayarkan melalui transfer bank atau pembayaran langsung di sekolah. Biaya ini sudah termasuk biaya administrasi dan tes seleksi.'
    },
    {
      category: 'Biaya',
      question: 'Apakah ada keringanan biaya untuk siswa kurang mampu?',
      answer: 'Ya, tersedia program beasiswa dan keringanan biaya untuk siswa yang mendaftar melalui jalur afirmasi dengan menunjukkan Kartu Indonesia Pintar (KIP) atau surat keterangan tidak mampu yang sah.'
    },
    {
      category: 'Seleksi',
      question: 'Apa saja yang diujikan dalam tes seleksi?',
      answer: 'Tes seleksi meliputi tes akademik (Matematika, Bahasa Indonesia, Bahasa Inggris, dan IPA) serta wawancara untuk menilai motivasi dan kesiapan calon siswa. Khusus jalur zonasi tidak ada tes akademik.'
    },
    {
      category: 'Seleksi',
      question: 'Bagaimana sistem penilaian seleksi PPDB?',
      answer: 'Penilaian menggunakan sistem poin yang menggabungkan nilai rapor (40%), hasil tes akademik (40%), dan prestasi/wawancara (20%). Untuk jalur zonasi, prioritas diberikan berdasarkan jarak tempat tinggal.'
    },
    {
      category: 'Dokumen',
      question: 'Apakah ijazah asli harus diserahkan saat pendaftaran?',
      answer: 'Tidak, saat pendaftaran online cukup mengunggah fotokopi ijazah yang telah dilegalisir. Ijazah asli baru diserahkan saat daftar ulang bagi calon siswa yang diterima.'
    },
    {
      category: 'Dokumen',
      question: 'Bagaimana jika belum memiliki ijazah saat pendaftaran?',
      answer: 'Calon siswa dapat menggunakan Surat Keterangan Lulus (SKL) dari sekolah asal yang telah dilegalisir. Ijazah asli wajib diserahkan paling lambat saat daftar ulang.'
    },
  ];

  const categories = ['Semua', 'Pendaftaran', 'Biaya', 'Seleksi', 'Dokumen', 'Umum'];

  const filteredFaqs = activeCategory === 'Semua' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={`py-16 lg:py-24 bg-white ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-headline font-bold text-text-primary mb-4">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Temukan jawaban untuk pertanyaan umum seputar pendaftaran PPDB
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 justify-center mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
                  activeCategory === category
                    ? 'bg-primary text-white shadow-elevation-sm'
                    : 'bg-surface text-text-secondary hover:bg-muted'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <div
                key={index}
                className="bg-surface rounded-xl overflow-hidden shadow-elevation-sm hover:shadow-elevation-md transition-smooth"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <div className="flex-1 pr-4">
                    <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded mb-2">
                      {faq.category}
                    </span>
                    <h3 className="text-lg font-semibold text-text-primary">
                      {faq.question}
                    </h3>
                  </div>
                  <Icon
                    name="ChevronDownIcon"
                    size={24}
                    variant="outline"
                    className={`text-text-secondary transition-transform flex-shrink-0 ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-6 animate-fade-in">
                    <p className="text-text-secondary leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact Support */}
          <div className="mt-12 bg-gradient-to-r from-primary to-brand-blue rounded-xl p-8 text-white text-center">
            <Icon name="QuestionMarkCircleIcon" size={48} variant="outline" className="mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Masih Ada Pertanyaan?</h3>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">
              Tim kami siap membantu menjawab pertanyaan Anda seputar pendaftaran PPDB
            </p>
            <button className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-white/90 transition-smooth shadow-elevation-md">
              <Icon name="ChatBubbleLeftRightIcon" size={20} variant="outline" />
              <span>Hubungi Kami</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}