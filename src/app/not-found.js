import Link from 'next/link';

export const metadata = { title: 'Page not found | Shanti Boutique Retreat' };

export default function NotFound() {
  return (
    <main className="nf">
      <img className="nf-logo" src="/img/shanti-logo.png" width="500" height="297" alt="Shanti Boutique Retreat" />
      <h1 className="h2">This path has wandered off</h1>
      <p className="lead">The page you were looking for isn’t here, but the rice fields, the shala and your immersion are.</p>
      <Link className="btn btn-clay" href="/" prefetch={false}>Back to Shanti</Link>
    </main>
  );
}
