import { readFileSync } from "node:fs";
import { ImageResponse } from "next/og";
import { articles, getArticle } from "@/lib/articles";

// Image de partage de chaque article (titre + portrait), produite une fois pour toutes au build.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return articles.map(({ slug }) => ({ slug }));
}

const portrait = `data:image/jpeg;base64,${readFileSync("public/delphine_first_page.jpg").toString("base64")}`;

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }): Promise<Response> {
  const article = getArticle((await params).slug);
  if (!article) return new Response(null, { status: 404 });

  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "68px 76px", background: "#FBF8F3", color: "#22303F" }}>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.12, letterSpacing: "-0.02em" }}>{article.title}</div>
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* Portrait volontairement petit : au-delà de 300 Ko environ, WhatsApp n'affiche plus l'aperçu. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={portrait} alt="" width={190} height={190} style={{ objectFit: "cover", borderRadius: 95 }} />
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 36, fontSize: 40, color: "#265C5E" }}>
            <span>Delphine de Lapeyrière</span>
            <span style={{ color: "#4A5463", fontSize: 32, marginTop: 6 }}>Biographe familiale</span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
