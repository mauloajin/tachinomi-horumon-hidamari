import "./google-name.css";
import "./globals.css";
const originalMetadata = {"title": "立ち飲みホルモン ひだまり｜東京・三軒茶屋", "description": "三軒茶屋駅から徒歩2分。ホルモン料理と店主が選ぶ焼酎を楽しむ、立ち飲みのカウンター。ひとりの寄り道から仲間との一杯まで、翌3時までお迎えします。", "alternates": {"canonical": "https://tachinomi-horumon-hidamari.vercel.app/"}, "openGraph": {"title": "立ち飲みホルモン ひだまり｜東京・三軒茶屋", "description": "三軒茶屋駅から徒歩2分。ホルモン料理と店主が選ぶ焼酎を楽しむ、立ち飲みのカウンター。ひとりの寄り道から仲間との一杯まで、翌3時までお迎えします。", "url": "https://tachinomi-horumon-hidamari.vercel.app/", "locale": "ja_JP", "type": "website", "images": ["https://tachinomi-horumon-hidamari.vercel.app/images/refresh-hero.jpg"]}, "twitter": {"card": "summary_large_image", "title": "立ち飲みホルモン ひだまり｜東京・三軒茶屋", "description": "三軒茶屋駅から徒歩2分。ホルモン料理と店主が選ぶ焼酎を楽しむ、立ち飲みのカウンター。ひとりの寄り道から仲間との一杯まで、翌3時までお迎えします。"}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"立ち飲みホルモン ひだまり｜三軒茶屋 居酒屋", openGraph:{...originalMetadata.openGraph,title:"立ち飲みホルモン ひだまり｜三軒茶屋 居酒屋"},twitter:{...originalMetadata.twitter,title:"立ち飲みホルモン ひだまり｜三軒茶屋 居酒屋"}};
