import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head" style={{ minHeight: "70svh", display: "grid", alignItems: "center", borderBottom: 0 }}>
      <div className="wrap">
        <p className="small">Error 404</p>
        <h1 className="display">Page not found</h1>
        <p className="lede">The page you requested does not exist or has been moved.</p>
        <div><Link className="btn btn-primary" href="/">Return to home</Link></div>
      </div>
    </section>
  );
}
