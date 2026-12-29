import Art from '@/components/Art';

/** Plain links, so the browser carries the picture from one page into the next. */
export default function Tile({ item, children }) {
  return (
    <article className="tile" id={item.id} data-linked={children ? undefined : ''}>
      {children ?? <Art id={item.id} name={item.name} />}
      <h3>
        <a href={`/work/${item.id}`}>{item.name}</a>
      </h3>
      <p>{item.line}</p>
    </article>
  );
}
