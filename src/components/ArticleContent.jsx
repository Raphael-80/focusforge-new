// export default function ArticleContent({ content = [] }) {
//   return (
//     <div className="text-[17px] md:text-[18px] leading-[1.9] text-[#171717]/80 dark:text-[#f5f2ea]/80">
//       {content.map((block, index) => {
//         switch (block.type) {
//           case "paragraph":
//             return (
//               <p
//                 key={index}
//                 className="mb-8"
//               >
//                 {block.text}
//               </p>
//             );

//           case "heading":
//             return (
//               <h2
//                 key={index}
//                 className="
//                   heading-font
//                   text-3xl
//                   md:text-4xl
//                   leading-tight
//                   text-[#171717]
//                   dark:text-[#f5f2ea]
//                   mt-16
//                   mb-7
//                 "
//               >
//                 {block.text}
//               </h2>
//             );

//           case "list":
//             return (
//               <ol
//                 key={index}
//                 className="
//                   list-decimal
//                   pl-7
//                   mb-10
//                   space-y-5
//                   marker:text-[#b7791f]
//                   marker:font-semibold
//                 "
//               >
//                 {(block.items || block.text || []).map(
//                   (item, itemIndex) => (
//                     <li
//                       key={itemIndex}
//                       className="pl-2"
//                     >
//                       {item}
//                     </li>
//                   )
//                 )}
//               </ol>
//             );

//           case "quote":
//             return (
//               <blockquote
//                 key={index}
//                 className="
//                   my-14
//                   border-l-2
//                   border-[#b7791f]
//                   pl-6
//                   md:pl-8
//                   py-2
//                   heading-font
//                   text-2xl
//                   md:text-3xl
//                   italic
//                   leading-relaxed
//                   text-[#171717]
//                   dark:text-[#f5f2ea]
//                 "
//               >
//                 “{block.text}”
//               </blockquote>
//             );

//           default:
//             return null;
//         }
//       })}
//     </div>
//   );
// }



export default function ArticleContent({ content = [] }) {
  return (
    <div className="text-[17px] md:text-[18px] leading-[1.9] text-[#171717]/80 dark:text-[#f5f2ea]/80">
      {content.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={index} className="mb-8 whitespace-pre-line">
                {block.text}
              </p>
            );

          case "heading":
            return (
              <h2
                key={index}
                className="heading-font text-3xl md:text-4xl leading-tight text-[#171717] dark:text-[#f5f2ea] mt-16 mb-7"
              >
                {block.text}
              </h2>
            );

          case "list":
            return (
              <ol
                key={index}
                className="list-decimal pl-7 mb-10 space-y-5 marker:text-[#b7791f] marker:font-semibold"
              >
                {(block.items || block.text || []).map(
                  (item, itemIndex) => (
                    <li key={itemIndex} className="pl-2">
                      {item}
                    </li>
                  )
                )}
              </ol>
            );

          case "quote":
            return (
              <blockquote
                key={index}
                className="my-14 border-l-2 border-[#b7791f] pl-6 md:pl-8 py-2 heading-font text-2xl md:text-3xl italic leading-relaxed text-[#171717] dark:text-[#f5f2ea]"
              >
                “{block.text}”
              </blockquote>
            );

          case "image":
            return (
              <figure key={index} className="my-12">
                <img
                  src={block.src}
                  alt={block.alt || block.caption || ""}
                  loading="lazy"
                  className="w-full max-h-[650px] object-cover rounded-2xl"
                />

                {block.caption && (
                  <figcaption className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case "video":
            return (
              <figure key={index} className="my-12">
                <div className="overflow-hidden rounded-2xl bg-black">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={block.poster || undefined}
                    className="w-full max-h-[650px] aspect-video object-contain"
                  >
                    <source
                      src={block.src}
                      type={block.format || "video/mp4"}
                    />
                    Your browser does not support video playback.
                  </video>
                </div>

                {block.caption && (
                  <figcaption className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
