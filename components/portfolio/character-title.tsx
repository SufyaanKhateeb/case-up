/** Server-rendered masks keep titles readable without JavaScript. */
export function CharacterTitle({ text, id }: { text: string; id: string }) {
  return <h2 id={id} aria-label={text}>{text.split(" ").map((word,index)=><span key={index}>{index > 0 && " "}<span className="title-word" aria-hidden="true">{Array.from(word).map((letter,letterIndex)=><span className="title-mask" key={letterIndex}><span className="title-char">{letter}</span></span>)}</span></span>)}</h2>;
}
