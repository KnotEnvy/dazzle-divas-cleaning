/** Keep "Ormond-by-the-Sea" on one line in large headings. */
export default function keepNames(text) {
  return text.split(/(\S+-by-the-Sea)/).map((part, i) => (
    i % 2 ? <span key={part} className="whitespace-nowrap">{part}</span> : part
  ));
}
