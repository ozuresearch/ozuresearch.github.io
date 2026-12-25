/* OZU Research — site data.
   ここに追記するだけでサイトに反映されます（index.html の編集は不要）。
   追記したら node scripts/build.mjs を実行してください（各ページの HTML・sitemap.xml・llms.txt を更新します）。

   members: {
     handle: "takahashi",              // URL は /team/takahashi/（英語版 /en/team/takahashi/）
     name: "高橋 佑輔",                 // 日本語表示名
     nameEn: "Yusuke Takahashi",
     roleJa: "研究員", role: "Researcher",
     photo: "assets/people/takahashi.jpg",   // 省略時はイニシャル表示
     bioJa: "…", bio: "…",
     links: [{ label: "ORCID", url: "https://orcid.org/…" }]
   }

   publications: {
     type: "paper" | "talk" | "article",
     year: 2026,
     title: "English title",  titleJa: "日本語タイトル",
     venue: "Conference name, City, Country",  venueJa: "会議名, 都市",
     authors: ["takahashi", "…"],            // members の handle（未登録の文字列も可）
     url: "https://…",                        // タイトルのリンク先
     tags: ["Topic"],
     links: [{ label: "PDF", url: "…" }, { label: "DOI", url: "…" }]
   }
*/
window.OZU_DATA = {
  products: [
    {
      name: "PHOTOPOP — an event photo service that sends photos to guests' phones right after they're taken",
      nameJa: "撮ったその場でスマホに届くイベント写真サービス「PHOTOPOP」",
      dateJa: "2026年12月7日リリース", date: "Released December 7, 2026",
      summaryJa: "イベント会場に置くだけで、その場が写真館になるサービス。撮った写真はQRコードからすぐに来場者のスマホに届く。カメラマンが常駐する形式に加え、AIが音声で話しかけ、ピースサインを合図に一眼カメラで撮影するブース版も用意。ブース版は無人でも運用でき、英語での呼びかけにも対応する。写真は撮ったままの素撮りが基本で、オプションで生成AIによる画像もつくれる。",
      summary: "Just set it up at an event venue and the spot becomes a photo studio. Photos reach guests' smartphones right away via a QR code. Besides the format with an on-site photographer, there is also a booth version where an AI talks to guests by voice and a DSLR takes the shot when someone makes a peace sign. The booth version can run without staff and also responds in English. Photos are delivered as shot by default, and AI-generated images are available as an option.",
      url: "https://photopop-ozu.vercel.app/intro",
      image: "assets/products/photopop.png",
      links: [
        { label: "photopop-ozu", url: "https://photopop-ozu.vercel.app/intro" }
      ]
    },
    {
      name: "OZU Co Production Manager — a pre-release check for AI-generated work",
      nameJa: "生成物の出荷前チェックツール「OZU Co Production Manager」",
      dateJa: "2026年12月2日ベータ版リリース", date: "Beta released December 2, 2026",
      summaryJa: "生成した画像・動画・テキストを、規制・ブランド・生活者・媒体・競合の5つの立場（5C）から確かめ、SHIP / FIX / REVIEW / BLOCK の判定と、根拠つきの修正指示を返すツール。判定するのは「良い画像か」ではなく、「このまま納品・投稿して事故が起きないか」。ClaudeなどのAIアシスタント（MCP）やコマンドライン（CLI）から、ファイルを渡して聞くだけで使える。現在はベータ版で、利用には登録とベータプログラムへの申し込みが必要。",
      summary: "A tool that checks generated images, video and text from five angles (5C: Compliance, Company, Customer, Channel and Competitor) and returns a SHIP / FIX / REVIEW / BLOCK decision with evidence-backed fix instructions. It does not judge whether an image is good, but whether it can be delivered or posted as it is without causing trouble. Hand it a file from an AI assistant such as Claude (MCP) or from the command line (CLI). It is in beta: using it requires signing up and applying to the beta program.",
      url: "https://cpm.ozu-inc.com/",
      image: "assets/products/co-production-manager.png",
      links: [
        { label: "cpm.ozu-inc.com", url: "https://cpm.ozu-inc.com/" },
        { labelJa: "紹介記事（note）", label: "Article on note (Japanese)", url: "https://note.com/ozuresearch/n/n9ba342415dd1" },
        { labelJa: "使い方（Zenn）", label: "Tutorial on Zenn (Japanese)", url: "https://zenn.dev/ozuresearch/articles/71cbc5f344bed6" }
      ]
    },
    {
      name: "Co Social Manager — AI that makes Instagram and X posts",
      nameJa: "SNS投稿をつくるAI「Co Social Manager」",
      dateJa: "2026年12月1日リリース", date: "Released December 1, 2026",
      summaryJa: "投稿先・目的・商品・トーンを選ぶだけで、Instagram・X向けの画像・タイトル・本文・ハッシュタグをひとつの投稿にまとめてつくるAI。プロンプトを書く必要はなく、ブランドの資料を覚えさせると次からはその口調で書く。商品の切り抜き画像を渡せば、それを参考に、商品の入った画像をAIが新しくつくる。無料のGeneratorプラン（月10回・カード登録不要）に加え、投稿プラン・受信箱・自動公開を備えた有料のSoloプラン（個人向け、最初の2週間無料）とTeamプラン（チーム向け）を提供する。",
      summary: "An AI that turns a few choices (where the post goes, what it is for, the product and the tone) into a complete Instagram or X post: image, title, text and hashtags. There is no prompt to write, and once it has read a brand's materials it writes in that brand's voice. Given a product cut-out, it uses it as a reference and generates a new image with the product in it. The free Generator plan (10 posts a month, no card needed) is joined by two paid plans with a posting plan, an inbox and automatic publishing: Solo for one person (2 weeks free) and Team for teams.",
      url: "https://csm.ozu-inc.com/",
      image: "assets/products/co-social-manager.png",
      links: [
        { label: "csm.ozu-inc.com", url: "https://csm.ozu-inc.com/" },
        { labelJa: "開発ストーリー（Medium・英語）", label: "Story on Medium", url: "https://medium.com/@cosocial.ozu/we-built-an-ai-that-starts-with-a-few-choices-not-a-blank-page-3f070dffe616" }
      ]
    },
    {
      name: "DECKU — AI briefing-to-storyboard tool",
      nameJa: "映像制作向けAIツール「DECKU」",
      dateJa: "2026年9月18日リリース", date: "Released September 18, 2026",
      summaryJa: "ブリーフィング資料を入れるだけで、企画書のたたき台ができる映像制作向けAIツール。演出方針の案出しからカット割り、企画書の書き出しまでをひとつの流れで実行。アップロードした資料をAIが自動整理し、演出方針の案を複数提案。方針が決まればカット割りを自動作成し、PPTX・PDF・JSONで書き出せる。",
      summary: "An AI tool for video production that turns briefing materials into a first-draft proposal in one flow — from directional proposals through cut breakdowns to a written proposal deck. It automatically organizes uploaded materials, proposes multiple directional options, builds a cut breakdown once a direction is set, and exports as PPTX, PDF, or JSON.",
      url: "https://decku-production.web.app/",
      image: "assets/products/decku.png",
      links: [
        { label: "decku-production", url: "https://decku-production.web.app/" },
        { labelJa: "ニュースリリース", label: "News release", url: "https://ozu-inc.com/aKQSenKI" }
      ]
    },
    {
      name: "pacutto — AI cut-sheet generator",
      nameJa: "カット表作成支援AIツール「ぱかっと」",
      dateJa: "2026年6月25日リリース", date: "Released June 25, 2026",
      summaryJa: "動画をアップロードするだけでAIがカット表の下書きを数分で作成。確認から編集までの作業時間を約60%削減。シーン検出・テロップ抽出・ナレーション書き起こし・PowerPoint出力を一気通貫で自動化。",
      summary: "Upload a video and AI drafts the cut sheet in minutes, cutting the time from review to edit by about 60%. Scene detection, on-screen text extraction, narration transcription and PowerPoint export run end to end.",
      url: "https://www.pacutto.com/",
      image: "assets/products/pacutto.png",
      links: [
        { label: "pacutto.com", url: "https://www.pacutto.com/" },
        { labelJa: "ニュースリリース", label: "News release", url: "https://ozu-inc.com/news/_8NP660c" }
      ]
    },
    {
      name: "OkiGO — morning habit app",
      nameJa: "朝の習慣化アプリ『OkiGO』",
      dateJa: "2026年4月6日リリース", date: "Released April 6, 2026",
      summaryJa: "行動経済学の「損失回避」の原理を活用し、意志力に頼らない習慣化を実現するサービス。ユーザーはポイントを預けて目標を宣言し、達成すればポイントを保持、未達成なら失う。アーリーアクセス版では朝のランニング習慣を支援し、目標時刻のアラームと位置情報によるチェックインで達成を計測する。",
      summary: "A habit app built on loss aversion from behavioural economics, so habits do not depend on willpower. Users stake points and declare a goal: meet it and the points stay, miss it and they are lost. The early-access version supports a morning running habit, measuring completion through an alarm at the target time and a location-based check-in.",
      url: "https://okigo.jp/",
      image: "assets/products/okigo.png",
      links: [
        { label: "okigo.jp", url: "https://okigo.jp/" },
        { labelJa: "ニュースリリース", label: "News release", url: "https://ozu-inc.com/news/MYIfUrjo" }
      ]
    },
    {
      name: "OASIS PASS — restroom queue solution",
      nameJa: "トイレ待機列ソリューション『OASIS PASS』",
      dateJa: "2025年8月20日リリース", date: "Released August 20, 2025",
      summaryJa: "野外フェスティバルや大型イベント会場のトイレ待機列問題を解決する統合型ソリューション。リアルタイム混雑可視化と誘導サポート、ダイナミックプライシング型「プレミアムトイレ」、無料トイレの一元管理ダッシュボードをまとめて提供する。2025年8月より実証実験を順次実施。",
      summary: "An integrated solution to restroom queues at outdoor festivals and large events, combining real-time congestion visualisation with on-site guidance, dynamically priced premium restrooms, and a dashboard that manages free restrooms in one place. Field trials began in August 2025.",
      url: "https://ozu-inc.com/news/20250820",
      image: "assets/products/oasis-pass.png",
      links: [
        { labelJa: "ニュースリリース", label: "News release", url: "https://ozu-inc.com/news/20250820" }
      ]
    }
  ],
  members: [
    {
      handle: "shinjo",
      name: "新城 良明", nameEn: "Yoshiaki Shinjo",
      roleJa: "共同研究所長", role: "Head of Research, OZU Research",
      photo: "assets/people/shinjo.png",
      bio: "Head of Research at OZU Research and CEO of OZU Inc. (Shibuya, Tokyo). He builds video and VFX production pipelines for the AI era, developing and deploying creative technology across AI and creative work. In 2026 he opened the OZU AI Creative Lab, an AI×VFX research base at PENS (Politeknik Elektronika Negeri Surabaya) in Indonesia, and runs an international internship programme with Chulalongkorn University in Thailand, building a network of AI talent rooted in Southeast Asia.",
      bioJa: "OZU Research研究所長。株式会社OZU（東京・渋谷）代表取締役。AI時代の映像・VFX制作体制の構築を目指し、AI×クリエイティブ領域で映像制作・VFX・クリエイティブテクノロジーの開発・実装を手がける。2026年、インドネシアの名門ポリテクニックPENS（スラバヤ電子工学ポリテクニック）にAI×VFX研究拠点「OZU AIクリエイティブ・ラボ」を開設。タイ・チュラロンコン大学との国際インターンシップも並行して推進し、東南アジアを起点としたAI人材ネットワークの構築を進める。"
    },
    {
      handle: "takahashi",
      name: "高橋 雄介 博士", nameEn: "Yusuke Takahashi, PhD",
      roleJa: "共同研究所長", role: "Head of Research, OZU Research",
      photo: "assets/people/takahashi.jpg",
      bio: "Co-Head of Research at OZU Research. Associate Professor, Faculty of Data Science, Musashino University. PhD in Media and Governance from Keio University. A computer scientist and serial entrepreneur, he co-founded AIx{} and EKIDEN.AI, a conversational AI running coach. His research concerns adaptive semantic infrastructure and knowledge bases built on orthogonalized meaning spaces. He has founded software startups in Silicon Valley and Tokyo, working across product design, growth and customer development. 500 Startups alumnus.",
      bioJa: "OZU Research共同研究所長。武蔵野大学データサイエンス学部 准教授。慶應義塾大学にてメディア・ガバナンス博士号取得。計算機科学者であり連続起業家。AIx{} を共同創業。AI対話型ランニングコーチ EKIDEN.AI を共同創業。直交化された意味空間に基づく適応的セマンティック基盤と知識ベースを研究する。シリコンバレーと東京でソフトウェアスタートアップを創業し、プロダクトデザイン・グロース・顧客開発に携わってきた。500 Startups 出身。"
    },
    {
      handle: "tamura",
      name: "田村 昂大", nameEn: "Takahiro Tamura",
      roleJa: "主任研究員", role: "Principal Researcher",
      photo: "assets/people/tamura.jpg",
      bio: "Principal Researcher at OZU Research. Head of international and industry–academia partnerships at OZU Inc.",
      bioJa: "OZU Research主任研究員。株式会社OZU 国際・産学連携責任者。"
    },
    {
      handle: "obed",
      name: "オベド クリスチャン", nameEn: "Obed Christian",
      roleJa: "研究員", role: "Researcher",
      photo: "assets/people/obed.jpg",
      bio: "Researcher at OZU Research. Fourth-year student, Musashino International Data Science (MIDS), Musashino University. Graduate of PENS, Surabaya.",
      bioJa: "OZU Research研究員。武蔵野大学国際データサイエンス学部（MIDS）学部4年。スラバヤ工科大学（PENS）卒業。"
    },
    {
      handle: "wajdi",
      name: "アクマド ザヒル ワジ", nameEn: "Achmad Zahir Wajdi",
      roleJa: "研究員", role: "Researcher",
      photo: "assets/people/wajdi.jpg",
      bio: "Researcher at OZU Research. Fourth-year student, Musashino International Data Science (MIDS), Musashino University. Graduate of PENS, Surabaya.",
      bioJa: "OZU Research研究員。武蔵野大学国際データサイエンス学部（MIDS）学部4年。スラバヤ工科大学（PENS）卒業。"
    }
  ],
  publications: [
    {
      type: "article", year: 2026,
      statusJa: "公開", status: "Published",
      title: "Who checks whether AI-made ads and social posts are safe to publish? (in Japanese)",
      titleJa: "生成AIで作った広告・SNS素材、「このまま出して大丈夫？」を誰が確かめるのか",
      venue: "OZU Research · note, December 15, 2026",
      venueJa: "OZU Research・note, 2026年12月15日",
      url: "https://note.com/ozuresearch/n/n9ba342415dd1",
      figureJa: "assets/products/co-production-manager-ja.png",
      figure: "assets/products/co-production-manager.png",
      summaryJa: "生成AIでつくった広告やSNS素材を、公開前に誰がどう確かめるのか。生成物の出荷前チェックツール「OZU Co Production Manager」（ベータ版）を、架空のブランドのキャプションを実際にチェックした結果とあわせて紹介する。",
      summary: "Who checks AI-made ads and social posts before they go out, and how? Introduces OZU Co Production Manager (beta), a pre-release check for generated work, with the result of a real check on a fictional brand's caption.",
      tags: ["product_news", "generative_AI", "brand_safety", "Co_Production_Manager"],
      links: [
        { label: "cpm.ozu-inc.com", url: "https://cpm.ozu-inc.com/" },
        { label: "Zenn (JA)", url: "https://zenn.dev/ozuresearch/articles/71cbc5f344bed6" }
      ]
    },
    {
      type: "article", year: 2026,
      statusJa: "公開", status: "Published",
      title: "Pick, generate, post: Co Social Manager is now available",
      titleJa: "選んで、つくって、投稿する。「Co Social Manager」を正式リリース",
      venue: "OZU Research · Product news, December 1, 2026",
      venueJa: "OZU Research・プロダクトニュース, 2026年12月1日",
      url: "https://medium.com/@cosocial.ozu/we-built-an-ai-that-starts-with-a-few-choices-not-a-blank-page-3f070dffe616",
      figureJa: "assets/products/co-social-manager-ja.png",
      figure: "assets/products/co-social-manager.png",
      summaryJa: "株式会社OZUは、Instagram と X の投稿をつくる AI「Co Social Manager」を2026年12月1日に正式リリースした。投稿先・目的・商品・トーンを選ぶだけで、画像・タイトル・本文・ハッシュタグがひとつの投稿としてまとめて届く。空のプロンプト欄から始めるのではなく、答えがすでに分かっている質問に答えるだけで文章づくりを任せられる設計で、何を公開するかを決めるのはあくまで使う人。無料の Generator プラン（月10回・カード登録不要）に加え、投稿プラン・受信箱・自動公開を備えた有料の Solo プラン（個人向け、最初の2週間無料）と Team プラン（チーム向け）を提供し、Google アカウントで誰でも利用を始められる。",
      summary: "OZU Inc. released Co Social Manager, an AI that makes Instagram and X posts, on December 1, 2026. Pick the platform, purpose, product and tone, and the image, title, text and hashtags arrive together as one post. Instead of starting from an empty prompt box, people answer a few questions they already know the answer to and let the tool do the writing, while they decide what goes out. The free Generator plan (10 posts a month, no card needed) is joined by two paid plans with a posting plan, an inbox and automatic publishing: Solo for one person (2 weeks free) and Team for teams. Anyone can start with a Google account.",
      tags: ["product_news", "generative_AI", "social_media", "Co_Social_Manager"],
      links: [
        { label: "csm.ozu-inc.com", url: "https://csm.ozu-inc.com/" },
        { label: "Medium (EN)", url: "https://medium.com/@cosocial.ozu/we-built-an-ai-that-starts-with-a-few-choices-not-a-blank-page-3f070dffe616" }
      ]
    },
    {
      type: "paper", year: 2026,
      statusJa: "採択（登壇予定）", status: "To appear",
      title: "Almost Nobody Can Deliver, While Everyone Can Generate: The Deployability Gap in AI Video Production",
      titleJa: "生成できても届けられない —— AI映像制作における実装可能性の格差",
      venue: "IES 2026, Yogyakarta, Indonesia",
      venueJa: "IES 2026, インドネシア・ジョグジャカルタ",
      authors: ["tamura", "shinjo", "takahashi", { name: "浦木 麻子", nameEn: "Asako Uraki" }],
      url: "https://aix.sc/publications/ies2026-deployability-gap",
      figureJa: "assets/papers/ies2026-deployability-gap-ja.png",
      figure: "assets/papers/ies2026-deployability-gap-en.png",
      summaryJa: "いまや誰でもプロンプトからプロらしい映像を生成できますが、それを対価を払うクライアントに納品できる人はほとんどいません。日本の大手パーソナルケアブランドの実際の広告キャンペーンの内側で、現行の画像・動画モデルに2,000回以上の生成をかけて、使えたカットはごく僅かでした。AI映像は納品可能でしたが、それは経験ある実務者が「技術が生き残れるカット」を見極め、その周りにワークフローを組んだ場合に限られます。本研究はこの障壁を Deployability Gap（納品可能性の断層）と名づけ、ラベル忠実性・解像度・演出制御・ライセンスにまたがって累積する構造的なミスマッチとして記述し、Prompt Accumulation Contradiction（プロンプト累積矛盾, PAC）を含む5つの失敗モードを特定しました。そして問いを「AIはこれを生成できるか」から「これはプロの制約下で納品できるか」へ組み替える Commercial Deployability Framework（商用納品可能性フレームワーク）を提案します。",
      summary: "Anyone can now generate professional-looking video from a prompt; almost no one can deliver it to a paying client. Inside a live advertising campaign for a major Japanese personal-care brand, more than 2,000 generations across current image and video models yielded only a handful of usable cuts: AI video proved deliverable, but only when an experienced practitioner judged which cuts the technology could survive and built the workflow around them. We name this barrier the Deployability Gap, a structural mismatch compounding across label fidelity, resolution, directorial control, and licensing. We identify five failure modes, including Prompt Accumulation Contradiction (PAC), and propose a Commercial Deployability Framework that reframes the question from “can AI generate this?” to “can this be delivered under professional constraints?”",
      tags: ["Deployability_Gap", "generative_AI", "AI_video_production", "Prompt_Accumulation_Contradiction", "advertising_technology"],
      links: [{ label: "AIx{} で読む", url: "https://aix.sc/publications/ies2026-deployability-gap" }]
    },
    {
      type: "paper", year: 2026,
      statusJa: "採択（登壇予定）", status: "To appear",
      title: "Closing the Loop: Verdict-Informed Stopping for Autonomous Brand-Consistent Image Revision",
      titleJa: "ループを閉じる —— ブランド整合的な画像修正を自律化する判定情報型ストッピング",
      venue: "ICAST 2026, Surabaya, Indonesia, October 9–10, 2026",
      venueJa: "ICAST 2026, インドネシア・スラバヤ, 2026年10月9〜10日",
      authors: ["wajdi", "obed", "tamura", "shinjo", "takahashi", { name: "浦木 麻子", nameEn: "Asako Uraki" }],
      url: "https://aix.sc/publications/icast2026-closing-the-loop",
      figureJa: "assets/papers/icast2026-closing-the-loop-ja.png",
      figure: "assets/papers/icast2026-closing-the-loop-en.png",
      summaryJa: "生成画像の自律的な修正ループには制御上の課題がある。各試行後に次元別の品質判定が得られたとき、システムはいつ出力を受け入れて止まり、いつ生成予算を次の修正サイクルに使うべきか。固定回数での停止や二値の GO/NO-GO ゲートは、どの次元が・どの程度失敗し・それがプロンプトで修正可能かという診断情報を捨ててしまう。本論文は6次元の実用到達度ルーブリックと修正可能性タグ付き失敗モード分類に基づく閉ループ修正エンジンを提示し、集約 GO/NO-GO ゲートと次元別の修正可能性チェックを組み合わせた判定情報型ストッピング（VIS）を提案する。ブランドXの7成果物・21回の実行で、VIS は固定回数停止と同等の最終収束率（81%対81%）を維持しつつ生成呼び出しを28%削減し（59回対82回）、14%の実行で早期予算停止を発動した。",
      summary: "Autonomous revision loops for generative image production face a control problem: given a per-dimension quality verdict after each attempt, when should the system stop and accept the output, and when should it spend more of the generation budget on another correction cycle? Fixed-budget stopping and binary GO/NO-GO gates ignore which dimensions failed, how severely, and whether those failures are correctable at the prompt level. This paper presents a Closed-Loop Revision Engine built on a six-dimensional production-survivability rubric and a correctability-tagged failure-mode taxonomy, and proposes Verdict-Informed Stopping (VIS), which combines an aggregate GO/NO-GO gate with a per-dimension correctability check. Across 21 runs on seven Brand X deliverables, VIS matched fixed-budget stopping on final convergence (81% vs. 81%) while using 28% fewer generation calls (59 vs. 82) and triggering early budget stops in 14% of runs.",
      tags: ["generative_AI", "closed-loop_revision", "verdict-informed_stopping", "Production_Survivability", "autonomous_quality_assurance", "advertising_technology"],
      links: [{ label: "AIx{} で読む", url: "https://aix.sc/publications/icast2026-closing-the-loop" }]
    },
    {
      type: "paper", year: 2026,
      statusJa: "発表済み", status: "Presented",
      title: "Will It Ship? Production Survivability of Generative AI for Commercial Video",
      titleJa: "これは納品できるか —— 商用映像における生成AIの実用到達度",
      venue: "IES 2026, Yogyakarta, Indonesia, August 1–3, 2026",
      venueJa: "IES 2026, インドネシア・ジョグジャカルタ, 2026年8月1〜3日",
      authors: ["obed", "wajdi", "tamura", "shinjo", "takahashi", { name: "浦木 麻子", nameEn: "Asako Uraki" }],
      url: "https://aix.sc/publications/ies2026-will-it-ship",
      figureJa: "assets/papers/ies2026-will-it-ship-ja.png",
      figure: "assets/papers/ies2026-will-it-ship-en.png",
      summaryJa: "商用のボディケアキャンペーンで実際に納品された7本のショート動画を基準に、11の生成モデル（画像4・動画7）を比較した埋め込み型ケーススタディ。実用到達度を6次元のルーブリックとして定義し、77セルの評価マトリクスで判定した。静止画はリファレンスを軸にしたプロンプト設計で商用水準に達する一方、動画は5〜8秒のチャンクに分割して得意なモデルへ振り分ける必要があり、人物の表情については試したすべてのモデルが実用の閾値に届かなかった。",
      summary: "An embedded case study comparing 11 generative models (4 image, 7 video) against seven short videos actually delivered for a commercial body-care campaign. Production survivability is defined as a six-dimensional rubric and judged over a 77-cell evaluation matrix. Stills reach commercial quality through reference-anchored prompting, while video must be split into 5–8 second chunks routed to the model best suited to each; for human facial expression, every model tested fell short of the usable threshold.",
      tags: ["Production_Survivability", "generative_AI", "commercial_video", "multimedia_quality", "model_routing"],
      links: [{ label: "AIx{} で読む", url: "https://aix.sc/publications/ies2026-will-it-ship" }]
    }
  ]
};
