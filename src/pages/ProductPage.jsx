import { useParams } from 'react-router-dom';

export default function ProductPage() {
  const { id } = useParams();
  return (
    <section>
      <h1>Карточка товара #{id}</h1>
    </section>
  );
}
