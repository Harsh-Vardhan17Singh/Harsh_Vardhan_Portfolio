import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Images,
  Trophy,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  AchievementItem,
  CERTIFICATIONS,
  CertificationItem,
} from '../../data/portfolioData';
import { useEscapeClose } from '../../hooks/useEscapeClose';

export function AchievementsGrid() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [galleryItem, setGalleryItem] = useState<AchievementItem | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);

  useEscapeClose(Boolean(galleryItem), () => setGalleryItem(null));

  const openGallery = (item: AchievementItem) => {
    setPhotoIdx(0);
    setGalleryItem(item);
  };

  const photos = galleryItem?.photos ?? [];
  const currentPhoto = photos[photoIdx];

  return (
    <>
      <section
        id="achievements"
        className="max-w-7xl mx-auto px-page-margin py-16 lg:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant scroll-mt-20"
      >
        <div className="flex flex-col gap-12">
          {/* Achievements */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Trophy className="w-4 h-4 text-light-primary dark:text-dark-primary" />
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                ACHIEVEMENTS &amp; COMPETITIVE PROGRAMMING
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
              {ACHIEVEMENTS.map((ach, idx) => (
                <motion.div
                  key={ach.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`font-title text-headline-md tabular-nums ${
                          ach.accent === 'primary'
                            ? 'text-light-primary dark:text-dark-primary'
                            : 'text-light-secondary dark:text-dark-secondary'
                        }`}
                      >
                        {ach.metric}
                      </span>
                      {ach.photos && ach.photos.length > 0 ? (
                        <Trophy className="w-4 h-4 text-light-secondary dark:text-dark-secondary" />
                      ) : (
                        <Code2 className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                      )}
                    </div>

                    {ach.badge && (
                      <span className="inline-block mb-1.5 px-2 py-0.5 rounded bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-[10px]">
                        {ach.badge}
                      </span>
                    )}

                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mb-1">
                      {ach.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {ach.detail}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    {ach.photos && ach.photos.length > 0 && (
                      <button
                        type="button"
                        onClick={() => openGallery(ach)}
                        data-cursor="PHOTOS"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded border border-light-secondary/60 dark:border-dark-secondary/60 text-light-secondary dark:text-dark-secondary font-mono text-[12px] hover:bg-light-secondary-container/40 dark:hover:bg-dark-secondary-container/40 transition-colors"
                      >
                        <Images className="w-3.5 h-3.5" />
                        <span>View Award &amp; Photos ({ach.photos.length})</span>
                      </button>
                    )}

                    <div className="w-full h-1.5 bg-light-surface-container-high dark:bg-dark-surface-container-high rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${ach.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        className={`h-full rounded-full ${
                          ach.accent === 'primary'
                            ? 'bg-light-primary dark:bg-dark-primary'
                            : 'bg-light-secondary dark:bg-dark-secondary'
                        }`}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-light-secondary dark:text-dark-secondary" />
                <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
                  CERTIFICATIONS · CLICK TO INSPECT
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              {CERTIFICATIONS.map((cert) => {
                const selected = activeCert?.id === cert.id;
                return (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setActiveCert(selected ? null : cert)}
                    className={`text-left rounded-lg p-4 border transition-all ${
                      selected
                        ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-light-secondary dark:border-dark-secondary shadow-sm'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant hover:border-light-outline dark:hover:border-dark-outline'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                        {cert.title}
                      </p>
                      <CheckCircle2 className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0 mt-0.5" />
                    </div>
                    <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                      {cert.issuer}
                    </p>
                  </button>
                );
              })}
            </div>

            {activeCert && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-lg border border-light-secondary/50 dark:border-dark-secondary/50 bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <span className="font-mono text-[11px] text-light-secondary dark:text-dark-secondary">
                    {activeCert.domain.toUpperCase()} · {activeCert.issuer.toUpperCase()}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface mt-0.5">
                    {activeCert.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="self-start sm:self-auto font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary"
                >
                  Close
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Hackathon Photo Gallery Modal */}
      <AnimatePresence>
        {galleryItem && currentPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGalleryItem(null)}
            className="fixed inset-0 z-[85] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 no-print"
            role="dialog"
            aria-modal="true"
            aria-label={galleryItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-3.5 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-3 bg-light-surface-container-low dark:bg-dark-surface-container">
                <div>
                  <span className="font-mono text-[11px] text-light-secondary dark:text-dark-secondary">
                    {galleryItem.badge || 'AWARD VERIFICATION'}
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {galleryItem.title} — {galleryItem.metric} Position
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setGalleryItem(null)}
                  aria-label="Close photo gallery"
                  className="w-9 h-9 rounded flex items-center justify-center hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 sm:p-5 flex flex-col gap-4">
                <div className="relative rounded-lg overflow-hidden bg-black/90 flex items-center justify-center h-72 sm:h-96">
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.caption}
                    className="max-h-full max-w-full object-contain"
                  />

                  {photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setPhotoIdx((i) => (i - 1 + photos.length) % photos.length)
                        }
                        aria-label="Previous photo"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPhotoIdx((i) => (i + 1) % photos.length)}
                        aria-label="Next photo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {currentPhoto.caption}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    {photos.map((p, i) => (
                      <button
                        key={p.src}
                        type="button"
                        onClick={() => setPhotoIdx(i)}
                        className={`w-12 h-9 rounded overflow-hidden border-2 transition-all ${
                          i === photoIdx
                            ? 'border-light-secondary dark:border-dark-secondary scale-105'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={p.src} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
