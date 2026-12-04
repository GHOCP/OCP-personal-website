import { NextRequest, NextResponse } from "next/server";
import COS from "cos-nodejs-sdk-v5";
import { getArticle, getArticleSlugs } from "@/lib/reader";

const cos = new COS({
  SecretId: process.env.COS_SECRET_ID,
  SecretKey: process.env.COS_SECRET_KEY,
});

let publishedImageKeys: Set<string> | undefined;

function getPublishedImageKeys() {
  if (publishedImageKeys) return publishedImageKeys;

  const keys = new Set<string>();
  for (const section of ["design", "photos", "research", "writings"]) {
    for (const slug of getArticleSlugs(section)) {
      const { frontmatter, content } = getArticle(slug, section);
      if (typeof frontmatter.cover === "string" && frontmatter.cover) {
        keys.add(frontmatter.cover);
      }

      // Figures use quoted src attributes or &&&-separated srcs attributes.
      const sources = /\s(src|srcs)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
      for (const [, attribute, doubleQuoted, singleQuoted] of content.matchAll(sources)) {
        const value = doubleQuoted ?? singleQuoted;
        const imageKeys = attribute === "srcs" ? value.split("&&&") : [value];
        for (const imageKey of imageKeys) {
          if (imageKey) keys.add(imageKey);
          if (attribute === "srcs" && imageKey.trim()) keys.add(imageKey.trim());
        }
      }
    }
  }

  if (process.env.NODE_ENV === "production") publishedImageKeys = keys;
  return keys;
}

export async function GET(request: NextRequest) {
  const key = request.nextUrl.searchParams.get("key");

  if (!key) {
    return NextResponse.json({ error: "Missing key" }, { status: 400 });
  }

  if (!getPublishedImageKeys().has(key)) {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }

  const url = cos.getObjectUrl({
    Bucket: "portfolio-photos-1482278338",
    Region: "ap-hongkong",
    Key: key,
    Sign: true,
    Expires: 3600,
  });

  return NextResponse.json({ url }, { headers: { "Cache-Control": "no-store" } });
}
