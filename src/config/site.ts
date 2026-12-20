/**
 * サイト全体の設定。まずここを自分の情報に書き換えてください。
 * 公開してよい情報だけを書きます（本名や住所などは載せないのがおすすめです）。
 *
 * 自己紹介・スキル・経歴・連絡先は、あまり変わらないのでコードに書いています。
 * 記事と制作実績（Works）は microCMS で管理します。
 */
export const siteConfig = {
  name: "Shinlab Portfolio",
  description:
    "シンラボのメンバーが Next.js と microCMS で作ったポートフォリオサイトのサンプルです。",

  author: {
    /** 表示名（ハンドルネームでもOK） */
    name: "Shinlab Taro",
    /** 肩書き・ひとこと */
    role: "Web エンジニア見習い",
    /** トップに出す短い自己紹介 */
    tagline: "Next.js と TypeScript で、小さく作って公開するのが好きです。",
    /** About ページの自己紹介（段落ごとに配列で） */
    bio: [
      "シンギュラリティ・ラボで、チーム開発をしながら Web 開発を学んでいます。",
      "2027年は、自分のインフラ（GitHub・Vercel・microCMS）を持ち、作ったものを公開して発信することを目標にしています。",
    ],
  },

  /** スキル。level は 1〜3 の目安（3 = 実務・チーム開発で使える） */
  skills: [
    {
      category: "フロントエンド",
      items: [
        { name: "TypeScript", level: 2 },
        { name: "React", level: 2 },
        { name: "Next.js", level: 2 },
        { name: "Tailwind CSS", level: 2 },
      ],
    },
    {
      category: "バックエンド・インフラ",
      items: [
        { name: "Node.js", level: 2 },
        { name: "Supabase", level: 1 },
        { name: "Vercel", level: 2 },
        { name: "microCMS", level: 1 },
      ],
    },
    {
      category: "ツール",
      items: [
        { name: "Git / GitHub", level: 3 },
        { name: "GitHub Actions", level: 1 },
        { name: "VS Code", level: 3 },
      ],
    },
  ],

  /** 経歴・活動（新しい順） */
  timeline: [
    { period: "2027年1月〜", title: "ポートフォリオサイトを公開（フェーズ1）" },
    { period: "2026年", title: "シンラボのチーム開発に参加（ポータルサイト）" },
    { period: "2025年", title: "プログラミングの学習を始める" },
  ],

  /** 連絡先ページに出すリンク。email は公開してよい場合だけ書きます */
  contact: {
    email: "",
    message:
      "お仕事のご相談や、記事へのご感想は、下の SNS からお気軽にどうぞ。",
  },

  links: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "X", href: "https://x.com/" },
    { label: "Zenn", href: "https://zenn.dev/" },
  ],
} as const;

export type SkillLevel = 1 | 2 | 3;
