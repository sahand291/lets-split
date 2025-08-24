'use client'

import Image from 'next/image'
import { useRef } from 'react'

export function ProductImageGallery() {
  const imageGallery = useRef<HTMLDivElement>(null)

  const images = [
    '/img/temp/kb.jpeg',
    '/img/temp/corne.webp',
    '/img/temp/lily58.webp',
    '/img/temp/kb.jpeg',
  ]

  function onImageClick(imageIndexs: number) {
    console.log()
    const nodeList: NodeListOf<HTMLImageElement> | undefined =
      imageGallery.current?.querySelectorAll('li > img')

    if (nodeList) {
      const imageNode = nodeList[imageIndexs] as HTMLImageElement
      imageNode.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      })
    }
  }
  return (
    <div className="space-y-4">
      <div
        ref={imageGallery}
        className="scrollbar-hide aspect-square overflow-x-auto overflow-y-hidden"
      >
        <ul className="flex h-full gap-3">
          {images.map((u, i) => (
            <li
              key={i}
              className="relative aspect-square h-full shrink-0 overflow-hidden rounded-lg border"
            >
              <Image
                src={u}
                fill
                alt="image gallery"
                className="z-0 aspect-square w-full object-cover"
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {images.map((u, i) => (
          <button
            key={i}
            onClick={() => onImageClick(i)}
            className="relative aspect-square cursor-pointer overflow-hidden rounded-lg border"
          >
            <Image src={u} fill alt="image gallery" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
