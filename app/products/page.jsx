export const metadata = {
  title: "VRemind School Platform | VX Software Solutions",
  description: "VRemind is the school platform from VX Software Solutions.",
  alternates: { canonical: "/vremind/" },
  robots: { index: false, follow: true },
};

export default function Products() {
  return (
    <main style={{ padding: "64px 24px", fontFamily: "sans-serif" }}>
      <meta httpEquiv="refresh" content="0; url=/vremind/" />
      <script dangerouslySetInnerHTML={{ __html: "location.replace('/vremind/')" }} />
      <p>
        VRemind has moved. <a href="/vremind/">Continue to VRemind</a>
      </p>
    </main>
  );
}
