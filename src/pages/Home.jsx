import { useLoaderData, Link } from 'react-router';
import Hero from '../components/Hero';
import Card from '../components/Card';
import RecipeCard from '../components/RecipeCard';

export default function Home() {  // ← NOTA: "export default function Home"
  const latestRecipes = useLoaderData();

  return (
    <div>
      <Hero />
      <section className="max-w-7xl mx-auto px-4 py-12">
        {/* tu contenido aquí */}
      </section>
    </div>
  );
}