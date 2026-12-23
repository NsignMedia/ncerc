"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useGalleries } from "@/lib/useGalleries";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowLeftCircle,
    ArrowRightCircle,
    ArrowUpRight,
    Camera,
    ChevronRight,
    Images,
    X,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";
type GalleryPhoto = {
    id: string;
    image: string;
    alt: string;
};

type PhotoCollection = {
    id: string;
    title: string;
    date: string;
    category: string;
    image: string;
    href: string;
    photos: GalleryPhoto[];
};


const Page = () => {

    const { galleries, loading, error } = useGalleries();

    const photoCollections = useMemo<PhotoCollection[]>(
        () =>
            galleries.map((g, i) => ({
                id: String(i + 1).padStart(2, "0"),
                title: g.title,
                date: g.date,
                category: g.category,
                image: g.coverImage.url,
                href: "/media_gallery/gallery/photo_gallery",
                photos: g.images.map((im, j) => ({
                    id: `${g.slug}-${String(j + 1).padStart(2, "0")}`,
                    image: im.url,
                    alt: im.alt || `${g.title} - Photo ${j + 1}`,
                })),
            })),
        [galleries]
    );

    // undefined while loading, on an error, or when there are no albums yet.
    // Every use of `featured` below is guarded, so the page can render with no data
    // (this also matters at build time, when the page is pre-rendered with no data).
    const featured: PhotoCollection | undefined = photoCollections[0];

    const [selectedCollection, setSelectedCollection] =
        useState<PhotoCollection | null>(null);

    const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(
        null
    );

    const openCollection = (collection: PhotoCollection) => {
        setSelectedCollection(collection);
        setSelectedPhotoIndex(null);
    };

    const closeCollection = () => {
        setSelectedCollection(null);
        setSelectedPhotoIndex(null);
    };

    const openPhoto = (index: number) => {
        setSelectedPhotoIndex(index);
    };

    const closeLightbox = useCallback(() => {
        setSelectedPhotoIndex(null);
    }, []);


    const showNextPhoto = useCallback(() => {
        if (!selectedCollection || selectedPhotoIndex === null) return;

        setSelectedPhotoIndex(
            (selectedPhotoIndex + 1) % selectedCollection.photos.length
        );
    }, [selectedCollection, selectedPhotoIndex]);

    const showPreviousPhoto = useCallback(() => {
        if (!selectedCollection || selectedPhotoIndex === null) return;

        setSelectedPhotoIndex(
            selectedPhotoIndex === 0
                ? selectedCollection.photos.length - 1
                : selectedPhotoIndex - 1
        );
    }, [selectedCollection, selectedPhotoIndex]);


    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (selectedPhotoIndex === null) return;

            if (event.key === "Escape") {
                closeLightbox();
            } else if (event.key === "ArrowRight") {
                showNextPhoto();
            } else if (event.key === "ArrowLeft") {
                showPreviousPhoto();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [
        selectedPhotoIndex,
        selectedCollection,
        closeLightbox,
        showNextPhoto,
        showPreviousPhoto,
    ]);


    useEffect(() => {
        if (selectedCollection) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [selectedCollection]);

    return (
        <>
            <SiteHeader />

            <main className="bg-[#faf7f2] text-[#20235A]">

                {/* =====================================================
                    HERO
                ===================================================== */}

                <section className="border-b border-[#20235A]/10 bg-[#faf7f2]">

                    <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">

                        {/* Breadcrumb */}

                        <div className="mb-12 flex items-center gap-2 text-xs text-[#20235A]/45">

                            <Link
                                href="/"
                                className="transition-colors hover:text-[#D2B87C]"
                            >
                                Home
                            </Link>

                            <ChevronRight size={13} />

                            <Link
                                href="/media_gallery/gallery"
                                className="transition-colors hover:text-[#D2B87C]"
                            >
                                Media Gallery
                            </Link>

                            <ChevronRight size={13} />

                            <span className="text-[#20235A]/70">
                                Photo Gallery
                            </span>

                        </div>


                        <div className="grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">

                            <div>

                                <div className="mb-5 flex items-center gap-3">

                                    <span className="h-px w-8 bg-[#D2B87C]" />

                                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#20235A]/50">
                                        NCERC Photo Gallery
                                    </span>

                                </div>

                                <h1 className="max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                                    Moments from
                                    <span className="text-[#D2B87C]">
                                        {" "}our journey.
                                    </span>
                                </h1>

                            </div>


                            <div className="lg:border-l lg:border-[#20235A]/10 lg:pl-8">

                                <p className="text-sm leading-7 text-[#20235A]/55">
                                    A curated collection of campus events,
                                    celebrations, achievements and experiences
                                    from the NCERC community.
                                </p>

                            </div>

                        </div>

                    </div>

                </section>

                {loading && (
                    <p className="py-24 text-center text-sm text-[#20235A]/50">Loading photos...</p>
                )}
                {!loading && error && (
                    <p className="py-24 text-center text-sm text-red-600">{error}</p>
                )}
                {!loading && !error && photoCollections.length === 0 && (
                    <p className="py-24 text-center text-sm text-[#20235A]/50">No photo collections yet.</p>
                )}

                {/* =====================================================
                    FEATURED
                ===================================================== */}

                {featured && (
                    <section className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">

                        <div className="mb-8 flex items-end justify-between">

                            <div>

                                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D2B87C]">
                                    Featured Collection
                                </span>

                                <h2 className="font-serif text-2xl sm:text-3xl">
                                    {featured.title}
                                </h2>

                            </div>

                            <span className="hidden text-xs text-[#20235A]/35 sm:block">
                                01 / {String(photoCollections.length).padStart(2, "0")}
                            </span>

                        </div>


                        <button
                            type="button"
                            onClick={() => openCollection(featured)}
                            className="group block w-full text-left"
                        >

                            <div className="grid overflow-hidden rounded-2xl border border-[#20235A]/10 bg-white lg:grid-cols-[1.55fr_0.45fr]">

                                {/* Image */}

                                <div className="relative aspect-[16/9] overflow-hidden">

                                    <Image
                                        src={featured.image}
                                        alt={featured.title}
                                        fill
                                        priority
                                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                                        sizes="(max-width: 1024px) 100vw, 70vw"
                                    />

                                </div>


                                {/* Content */}

                                <div className="flex flex-col justify-between p-6 sm:p-8">

                                    <div>

                                        <div className="mb-6 flex items-center justify-between">

                                            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D2B87C]">
                                                {featured.category}
                                            </span>

                                            <Camera
                                                size={17}
                                                strokeWidth={1.5}
                                                className="text-[#20235A]/30"
                                            />

                                        </div>

                                        <h3 className="font-serif text-2xl leading-tight text-[#20235A]">
                                            {featured.title}
                                        </h3>

                                        <p className="mt-4 text-sm leading-6 text-[#20235A]/50">
                                            Explore photographs capturing the
                                            energy and spirit of {featured.title}.
                                        </p>

                                    </div>


                                    <div className="mt-8 flex items-center justify-between border-t border-[#20235A]/10 pt-5">

                                        <span className="text-xs text-[#20235A]/40">
                                            {featured.photos.length} Photos
                                        </span>

                                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#20235A]/15 text-[#20235A] transition-all duration-300 group-hover:border-[#D2B87C] group-hover:bg-[#D2B87C]">
                                            <ArrowUpRight size={16} />
                                        </span>

                                    </div>

                                </div>

                            </div>

                        </button>

                    </section>
                )}


                {/* =====================================================
                    COLLECTIONS
                ===================================================== */}

                {photoCollections.length > 1 && (
                    <section className="border-y border-[#20235A]/10 bg-white">

                        <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">

                            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                                <div>

                                    <div className="mb-3 flex items-center gap-2">

                                        <Images
                                            size={16}
                                            strokeWidth={1.5}
                                            className="text-[#D2B87C]"
                                        />

                                        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#20235A]/45">
                                            Collections
                                        </span>

                                    </div>

                                    <h2 className="font-serif text-2xl sm:text-3xl">
                                        Explore the archive
                                    </h2>

                                </div>

                                <p className="max-w-sm text-xs leading-6 text-[#20235A]/45">
                                    Select a collection to view all photographs
                                    from the event.
                                </p>

                            </div>


                            {/* Grid */}

                            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">

                                {photoCollections.slice(1).map((collection) => (

                                    <button
                                        key={collection.id}
                                        type="button"
                                        onClick={() => openCollection(collection)}
                                        className="group text-left"
                                    >

                                        <article>

                                            {/* Image */}

                                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#20235A]/5">

                                                <Image
                                                    src={collection.image}
                                                    alt={collection.title}
                                                    fill
                                                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                />

                                                {/* Hover overlay */}

                                                <div className="absolute inset-0 bg-[#20235A]/0 transition-colors duration-500 group-hover:bg-[#20235A]/15" />

                                                {/* Number */}

                                                <span className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 font-serif text-xs text-[#20235A]">
                                                    {collection.id}
                                                </span>

                                                {/* Arrow */}

                                                <span className="absolute bottom-4 right-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-[#20235A] opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                                    <ArrowUpRight size={15} />
                                                </span>

                                            </div>


                                            {/* Text */}

                                            <div className="pt-4">

                                                <div className="mb-2 flex items-center justify-between">

                                                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                                        {collection.category}
                                                    </span>

                                                    <span className="text-[11px] text-[#20235A]/35">
                                                        {collection.photos.length} Photos
                                                    </span>

                                                </div>

                                                <h3 className="font-serif text-xl leading-snug text-[#20235A] transition-colors duration-300 group-hover:text-[#D2B87C]">
                                                    {collection.title}
                                                </h3>

                                                <div className="mt-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#20235A]/40 transition-colors group-hover:text-[#20235A]">

                                                    View photos

                                                    <ArrowUpRight size={12} />

                                                </div>

                                            </div>

                                        </article>

                                    </button>

                                ))}

                            </div>

                        </div>

                    </section>
                )}


                {/* =====================================================
                    SMALL CTA
                ===================================================== */}

                <section className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">

                    <div className="flex flex-col gap-6 rounded-2xl bg-[#20235A] px-7 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between">

                        <div>

                            <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D2B87C]">
                                NCERC Media
                            </span>

                            <h2 className="font-serif text-2xl text-white sm:text-3xl">
                                More stories are waiting to be explored.
                            </h2>

                        </div>


                        <Link
                            href="/media_gallery/gallery"
                            className="group flex w-fit items-center gap-3 rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-white transition-all duration-300 hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A]"
                        >
                            Back to Media Gallery

                            <ArrowUpRight
                                size={15}
                                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />

                        </Link>

                    </div>

                </section>

            </main>


            {/* =========================================================
                COLLECTION OVERLAY
            ========================================================= */}

            {selectedCollection && (
                <div className="fixed inset-0 z-[1000] overflow-y-auto bg-[#faf7f2]">

                    {/* Header */}

                    <div className="sticky top-0 z-20 border-b border-[#20235A]/10 bg-[#faf7f2]/95 backdrop-blur-md">

                        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 sm:px-10 lg:px-14">

                            <div className="flex items-center gap-4">

                                <button
                                    type="button"
                                    onClick={closeCollection}
                                    aria-label="Close photo collection"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#20235A]/15 transition-all hover:border-[#D2B87C] hover:bg-[#D2B87C]"
                                >
                                    <ArrowLeft size={16} />
                                </button>

                                <div>

                                    <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                        {selectedCollection.category}
                                    </span>

                                    <h2 className="font-serif text-xl text-[#20235A] sm:text-2xl">
                                        {selectedCollection.title}
                                    </h2>

                                </div>

                            </div>


                            <button
                                type="button"
                                onClick={closeCollection}
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#20235A]/15 transition-all hover:border-[#D2B87C] hover:bg-[#D2B87C]"
                                aria-label="Close gallery"
                            >
                                <X size={17} />
                            </button>

                        </div>

                    </div>


                    {/* Gallery */}

                    <div className="mx-auto max-w-[1400px] px-6 py-10 sm:px-10 lg:px-14 lg:py-14">

                        <div className="mb-8 flex items-end justify-between">

                            <div>

                                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D2B87C]">
                                    Photo Collection
                                </span>

                                <p className="text-sm text-[#20235A]/50">
                                    {selectedCollection.photos.length} photographs
                                    {" "}·{" "}
                                    {selectedCollection.date}
                                </p>

                            </div>

                        </div>


                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                            {selectedCollection.photos.map((photo, index) => (

                                <button
                                    key={photo.id}
                                    type="button"
                                    onClick={() => openPhoto(index)}
                                    className="group relative overflow-hidden rounded-xl bg-[#20235A]/5 text-left"
                                >

                                    <div className="relative aspect-[4/3]">

                                        <Image
                                            src={photo.image}
                                            alt={photo.alt}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        />

                                        <div className="absolute inset-0 bg-[#20235A]/0 transition-colors duration-300 group-hover:bg-[#20235A]/20" />

                                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100">

                                            <span className="rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#20235A]">
                                                {photo.id}
                                            </span>

                                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#20235A]">
                                                <ArrowUpRight size={14} />
                                            </span>

                                        </div>

                                    </div>

                                </button>

                            ))}

                        </div>

                    </div>

                </div>
            )}


            {/* =========================================================
                LIGHTBOX
            ========================================================= */}

            {selectedCollection && selectedPhotoIndex !== null && (

                <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#11121c]/95 px-4 py-6">

                    {/* Close */}

                    <button
                        type="button"
                        onClick={closeLightbox}
                        aria-label="Close photo"
                        className="absolute right-5 top-5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A]"
                    >
                        <X size={18} />
                    </button>


                    {/* Previous */}

                    <button
                        type="button"
                        onClick={showPreviousPhoto}
                        aria-label="Previous photo"
                        className="absolute left-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A] sm:left-7"
                    >
                        <ArrowLeftCircle size={23} strokeWidth={1.5} />
                    </button>


                    {/* Next */}

                    <button
                        type="button"
                        onClick={showNextPhoto}
                        aria-label="Next photo"
                        className="absolute right-4 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A] sm:right-7"
                    >
                        <ArrowRightCircle size={23} strokeWidth={1.5} />
                    </button>


                    {/* Image */}

                    <div className="relative flex h-full w-full max-w-6xl items-center justify-center">

                        <div className="relative h-[75vh] w-full">

                            <Image
                                src={
                                    selectedCollection.photos[selectedPhotoIndex]
                                        .image
                                }
                                alt={
                                    selectedCollection.photos[selectedPhotoIndex]
                                        .alt
                                }
                                fill
                                priority
                                className="object-contain"
                                sizes="100vw"
                            />

                        </div>

                    </div>


                    {/* Bottom information */}

                    <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4 whitespace-nowrap rounded-full border border-white/10 bg-white/10 px-5 py-2.5 text-white backdrop-blur-md">

                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D2B87C]">
                            {selectedCollection.photos[selectedPhotoIndex].id}
                        </span>

                        <span className="h-3 w-px bg-white/20" />

                        <span className="text-xs text-white/70">
                            {selectedPhotoIndex + 1} /{" "}
                            {selectedCollection.photos.length}
                        </span>

                    </div>

                </div>
            )}


            <FooterSection />
        </>
    );
};

export default Page;