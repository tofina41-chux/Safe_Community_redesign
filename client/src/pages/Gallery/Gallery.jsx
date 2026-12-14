
import { useEffect, useState } from 'react';

import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Images,
  LoaderCircle,
  Pause,
  Play,
  Video,
} from 'lucide-react';

import Button from '../../components/ui/Button.jsx';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import CTASection from '../../components/common/CTASection.jsx';

import { getPublicGalleryMedia } from '../../services/mediaService.js';

function MediaPlaceholder({ type = 'image' }) {
  const Icon = type === 'video' ? Video : Camera;

  return (
    <div className="flex h-full min-h-64 items-center justify-center bg-gradient-to-br from-sky-100 via-sky-50 to-green-100">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/90 text-sky-700 shadow-sm">
        <Icon size={30} strokeWidth={1.5} />
      </div>
    </div>
  );
}

function formatDate(date) {
  if (!date) return '';

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return '';

  return parsed.toLocaleDateString('en-KE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function PhotoSlideshow({ photos }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const totalPhotos = photos.length;
  const activePhoto = photos[activeIndex];

  useEffect(() => {
    if (activeIndex >= totalPhotos) {
      setActiveIndex(0);
    }
  }, [activeIndex, totalPhotos]);

  useEffect(() => {
    if (!isPlaying || totalPhotos <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % totalPhotos);
    }, 5500);

    return () => clearInterval(interval);
  }, [isPlaying, totalPhotos]);

  function showPrevious() {
    setActiveIndex((current) =>
      current === 0 ? totalPhotos - 1 : current - 1
    );
  }

  function showNext() {
    setActiveIndex((current) => (current + 1) % totalPhotos);
  }

  if (!activePhoto) return null;

  const caption =
    activePhoto.caption ||
    activePhoto.alt_text ||
    'Safe Community Kenya';

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
      <div
        className="group relative aspect-[4/3] overflow-hidden bg-slate-950 sm:aspect-[16/9] lg:aspect-[2/1]"
        aria-roledescription="carousel"
        aria-label="Safe Community Kenya photo slideshow"
      >
        {activePhoto.public_url ? (
          <img
            key={activePhoto.id}
            src={activePhoto.public_url}
            alt={activePhoto.alt_text || caption}
            className="h-full w-full object-cover transition-opacity duration-700"
          />
        ) : (
          <MediaPlaceholder />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/10" />

        <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-slate-950/50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
          <Camera size={14} />
          Photo {activeIndex + 1} of {totalPhotos}
        </span>

        {totalPhotos > 1 && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous photo"
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-slate-950/50 text-white backdrop-blur-md transition hover:bg-white hover:text-slate-950 sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft size={25} />
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-slate-950/50 text-white backdrop-blur-md transition hover:bg-white hover:text-slate-950 sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight size={25} />
            </button>
          </>
        )}

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-5 text-white sm:p-8 lg:p-10">
          <div className="max-w-3xl">
            <p className="text-lg font-bold leading-7 sm:text-2xl">
              {caption}
            </p>

            {activePhoto.created_at && (
              <p className="mt-2 text-sm text-white/75">
                {formatDate(activePhoto.created_at)}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {photos.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to photo ${index + 1}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'w-8 bg-white'
                      : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>

            {totalPhotos > 1 && (
              <button
                type="button"
                onClick={() => setIsPlaying((playing) => !playing)}
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-slate-950"
              >
                {isPlaying ? <Pause size={17} /> : <Play size={17} />}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-7">
        <div>
          <p className="text-sm font-semibold text-slate-800">
            Moments from our community
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Explore the published photo collection.
          </p>
        </div>

        <span className="rounded-full bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-800">
          {totalPhotos} {totalPhotos === 1 ? 'photo' : 'photos'}
        </span>
      </div>
    </div>
  );
}

function VideoCard({ media }) {
  const caption =
    media.caption || media.alt_text || 'Safe Community Kenya video';

  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
      <div className="aspect-video overflow-hidden bg-black">
        <video
          src={media.public_url}
          controls
          preload="metadata"
          className="h-full w-full object-contain"
          aria-label={caption}
        >
          Your browser does not support video playback.
        </video>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-white">{caption}</h3>

            {media.created_at && (
              <p className="mt-2 text-xs text-slate-400">
                {formatDate(media.created_at)}
              </p>
            )}
          </div>

          <Video size={19} className="shrink-0 text-sky-300" />
        </div>
      </div>
    </article>
  );
}

function EmptyMediaState({ type, description }) {
  const Icon = type === 'video' ? Video : Images;

  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
        <Icon size={29} />
      </div>

      <h3 className="mt-5 font-heading text-xl font-bold text-slate-950">
        No published {type === 'video' ? 'videos' : 'photographs'} yet
      </h3>

      <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}

export default function Gallery() {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadGallery() {
      try {
        setLoading(true);
        setError('');

        const items = await getPublicGalleryMedia();

        if (isMounted) {
          setMedia(items);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.message || 'Unable to load gallery content at the moment.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadGallery();

    return () => {
      isMounted = false;
    };
  }, []);

  const photos = media.filter(
    (item) => item.media_type === 'image'
  );

  const videos = media.filter(
    (item) => item.media_type === 'video'
  );

  // Use an actual published organisation photo for the hero background.
  const heroPhoto = photos.find((photo) => photo.public_url);

  return (
    <div className="public-gallery overflow-hidden">

      {/* GALLERY HERO */}
      <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-slate-950 sm:min-h-[680px] lg:min-h-[740px]">

        {/* Published photo background */}
        {heroPhoto && (
          <img
            src={heroPhoto.public_url}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
        )}

        {/* Fallback background while no published photos exist */}
        {!heroPhoto && (
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 bg-gradient-to-br from-slate-900 via-sky-950 to-green-950"
          />
        )}

        {/* Dark overlays for text readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/15"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/20"
        />

        {/* Hero content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-36 pt-24 sm:px-8 sm:pb-40 sm:pt-28 lg:pb-44 lg:pt-32">
          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-lg">
              <Camera size={17} className="text-brand-primary-600" />
              Our Gallery
            </span>

            <h1 className="mt-7 font-heading text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
              Our{' '}
              <span className="text-brand-secondary-400">
                Gallery
              </span>
            </h1>

            <h2 className="mt-5 text-xl font-bold leading-snug text-white sm:text-2xl lg:text-3xl">
              Moments that inspire, stories that matter.
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Explore photographs and videos documenting the work,
              activities and impact of Safe Community Kenya.
            </p>

            <div className="mt-8">
              <Button
  href="#photo-albums"
  size="lg"
  showArrow
  className="!bg-white !text-slate-950 hover:!bg-sky-50"
>
  Browse Media
</Button>
            </div>

            {/* Four organisation brand colours */}
            <div
              aria-label="Safe Community Kenya brand colours"
              className="mt-9 flex items-center gap-1.5"
            >
              <span className="h-2.5 w-12 rounded-full bg-[#168bcb]" />
              <span className="h-2.5 w-12 rounded-full bg-[#26965a]" />
              <span className="h-2.5 w-12 rounded-full bg-[#f39a32]" />
              <span className="h-2.5 w-12 rounded-full bg-[#d94b45]" />
            </div>
          </div>
        </div>

        {/* Curved white transition */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10"
        >
          <svg
            viewBox="0 0 1440 150"
            preserveAspectRatio="none"
            className="block h-20 w-full sm:h-28 lg:h-36"
          >
            <path
              d="M0,55 C280,100 460,125 720,125 C1000,125 1200,80 1440,35 L1440,150 L0,150 Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* PHOTO SLIDESHOW */}
      <section
        id="photo-albums"
        className="relative z-20 mx-auto max-w-7xl scroll-mt-24 px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-10"
      >
        <div className="mb-10">
          <SectionHeading
            eyebrow="Photo gallery"
            title="Moments worth sharing."
            description="A visual collection of published photographs from Safe Community Kenya."
            theme="green"
          />
        </div>

        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center">
            <LoaderCircle
              size={32}
              className="animate-spin text-brand-primary-600"
            />
            <p className="mt-4 text-sm text-slate-500">
              Loading photographs...
            </p>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center"
          >
            <p className="font-semibold text-red-800">
              We couldn't load the gallery.
            </p>
            <p className="mt-2 text-sm text-red-700">{error}</p>
          </div>
        ) : photos.length === 0 ? (
          <EmptyMediaState
            type="image"
            description="Official photographs will appear here once they have been uploaded and approved for publication."
          />
        ) : (
          <PhotoSlideshow photos={photos} />
        )}
      </section>

      {/* VIDEO STORIES */}
      <section
        id="videos"
        className="scroll-mt-20 bg-slate-950 py-16 text-white sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-sky-300">
              <Video size={14} />
              Video stories
            </span>

            <h2 className="mt-5 font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              See the stories behind the work.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              Watch videos documenting activities, conversations and
              experiences from the organisation.
            </p>
          </div>

          {loading ? (
            <div className="flex min-h-48 flex-col items-center justify-center">
              <LoaderCircle
                size={30}
                className="animate-spin text-sky-300"
              />
              <p className="mt-4 text-sm text-slate-400">
                Loading videos...
              </p>
            </div>
          ) : error ? (
            <div
              role="alert"
              className="rounded-2xl border border-red-400/20 bg-red-400/10 p-6 text-sm text-red-200"
            >
              Video content could not be loaded.
            </div>
          ) : videos.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/20 bg-white/5 px-6 py-14 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-sky-200">
                <Video size={29} />
              </div>

              <h3 className="mt-5 font-heading text-xl font-bold text-white">
                Video collection coming soon
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-400">
                Official videos will appear here once they have been
                uploaded and approved for publication.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {videos.map((video) => (
                <VideoCard key={video.id} media={video} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <CTASection
          eyebrow="Stay connected"
          title="Be part of the next story."
          description="Discover opportunities to connect with, contribute to and support the organisation."
          primaryLabel="Get involved"
          primaryTo="/get-involved"
          secondaryLabel="Contact us"
          secondaryTo="/contact"
          theme="dark"
        />
      </section>
    </div>
  );
}
