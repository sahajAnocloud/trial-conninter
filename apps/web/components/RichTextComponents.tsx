import Image from 'next/image'
import { PortableTextComponents } from '@portabletext/react'
import { urlForImage } from '../sanity/lib/image'

export const RichTextComponents: PortableTextComponents = {
    types: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        image: ({ value }: any) => {
            return (
                <div style={{ position: 'relative', width: '100%', height: '400px', margin: '40px auto' }}>
                    <Image
                        style={{ objectFit: 'contain' }}
                        src={urlForImage(value).url()}
                        alt={value.alt || 'Blog Post Image'}
                        fill
                    />
                </div>
            )
        },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        video: ({ value }: any) => {
            // Logic for determining if it's an external YouTube/Vimeo URL or a hosted file
            if (value.videoType === 'url' && value.url) {
                // Quick extraction for YouTube - in a real app you'd want a robust parser
                const getYoutubeId = (url: string) => {
                    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
                    const match = url.match(regExp)
                    return match && match[2].length === 11 ? match[2] : null
                }
                const videoId = getYoutubeId(value.url)

                if (videoId) {
                    return (
                        <div style={{ position: 'relative', width: '100%', maxWidth: '800px', margin: '32px auto', aspectRatio: '16/9' }}>
                            <iframe
                                src={`https://www.youtube.com/embed/${videoId}`}
                                title="YouTube video player"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                style={{ width: '100%', height: '100%', borderRadius: '12px', border: 'none' }}
                            />
                            {value.caption && <p style={{ textAlign: 'center', fontSize: '14px', color: 'var(--neutral-500)', marginTop: '8px' }}>{value.caption}</p>}
                        </div>
                    )
                }
                return (
                    <div style={{ margin: '32px auto', maxWidth: '800px', textAlign: 'center', color: '#e84040', border: '1px solid #fca5a5', padding: '16px', borderRadius: '8px', background: '#fef2f2' }}>
                        Unsupported video URL provided. please use a valid YouTube or Vimeo URL.
                    </div>
                )
            } else if (value.videoType === 'file' && value.videoFile?.asset?._ref) {
                // You would need to resolve the file URL using sanity client here instead of URL for Image
                // For simplicity in this demo, let's just render a standard video tag assuming we fetch the URL
                const fileRef = value.videoFile.asset._ref
                // Basic ref parsing for Sanity file assets: file-UUID-mp4
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                const [_type, id, extension] = fileRef.split('-')
                const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
                const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET
                const fileUrl = `https://cdn.sanity.io/files/${projectId}/${dataset}/${id}.${extension}`

                return (
                    <div style={{ maxWidth: '800px', margin: '32px auto' }}>
                        <video controls style={{ width: '100%', borderRadius: '12px' }}>
                            <source src={fileUrl} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        {value.caption && <p style={{ textAlign: 'center', fontSize: '14px', color: 'var(--neutral-500)', marginTop: '8px' }}>{value.caption}</p>}
                    </div>
                )
            }
            return null
        },
    },
    list: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        bullet: ({ children }: any) => (
            <ul className="list-disc pl-5 ml-4 mt-2 space-y-2">{children}</ul>
        ),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        number: ({ children }: any) => (
            <ol className="list-decimal pl-5 ml-4 mt-2 space-y-2">{children}</ol>
        ),
    },
    listItem: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        bullet: ({ children }: any) => (
            <li className="mb-2" style={{ listStyleType: 'disc' }}>{children}</li>
        ),
    },
    marks: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        link: ({ children, value }: any) => {
            const rel = !value.href.startsWith('/') ? 'noreferrer noopener' : undefined
            return (
                <a
                    href={value.href}
                    rel={rel}
                    className="underline decoration-purple-500 hover:decoration-black"
                >
                    {children}
                </a>
            )
        },
    },
}
