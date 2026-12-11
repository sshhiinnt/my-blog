
import Aside from "components/aside";
import Link from "next/link";
import { WebPageSchema } from "components/structuredData";

export async function generateMetadata() {
    return {
        title: "YAMAORIのサイトポリシー",
        description:
            "YAMAORIのサイトポリシーです。プライバシーポリシー、広告・アフィリエイト、免責事項、運営者情報について掲載しています。",
        alternates: {
            canonical: "https://yamaori.jp/site-policy",
        },
    };
}

export default function Policy() {
    return (
        <>
            <WebPageSchema
                url="https://yamaori.jp/site-policy"
                name="YAMAORIのサイトポリシー"
                description="YAMAORIのプライバシーポリシー、広告・アフィリエイト、免責事項、運営者情報について説明しています。"
                lastReviewed="2026-12-11T00:00:00.000Z"
                authorName="都市慎太郎"
            />

            <div className="flex justify-center bg-secondary">
                <main className="max-w-4xl w-full bg-accentry my-4 p-4 rounded-3xl">

                    <h1 className="text-3xl font-bold text-center">
                        サイトポリシー
                    </h1>

                    {/* 免責事項 */}
                    <section className="my-6">
                        <h2 className="text-xl font-bold m-1">
                            免責事項
                        </h2>

                        <p className="mt-2">
                            当サイトに掲載する情報については、正確性や最新性の確保に努めておりますが、その内容の正確性、完全性、安全性を保証するものではありません。
                            当サイトの情報を利用する際は、ご自身の判断と責任においてご利用ください。
                        </p>

                        <p className="mt-4">
                            当サイトでは、登山、クライミング、トレイルランニング、沢登りなどのアウトドア活動や、装備・ギアに関する情報を掲載しています。
                            これらの情報は参考情報であり、実際の活動における安全を保証するものではありません。
                            山行や装備の使用にあたっては、現地の状況、天候、自身の技術や体力などを考慮し、適切な判断を行ってください。
                        </p>

                        <p className="mt-4">
                            当サイトの情報を利用したことにより損害が生じた場合であっても、法令上認められる範囲を超えて、当サイト運営者が責任を負うものではありません。
                        </p>
                    </section>

                    {/* 広告・アフィリエイト */}
                    <section className="my-6">
                        <h2 className="text-xl font-bold m-1">
                            広告・アフィリエイトについて
                        </h2>

                        <p className="mt-2">
                            当サイトでは、第三者配信の広告サービスおよびアフィリエイトプログラムを利用する場合があります。
                            これらの広告サービスでは、ユーザーの興味や関心に応じた広告を表示するため、Cookieなどの情報を使用することがあります。
                        </p>

                        <p className="mt-4">
                            当サイトは、Amazonアソシエイト・プログラムの参加者です。
                            YAMAORIは、Amazon.co.jpアソシエイトとして、適格販売により収入を得ています。
                        </p>

                        <p className="mt-4">
                            当サイトでは、商品やサービスを紹介する際、実際の使用経験や公開されている情報などを参考にしています。
                            商品の購入やサービスの利用については、販売元の情報も確認したうえで、ご自身の判断で行ってください。
                        </p>
                    </section>

                    {/* プライバシーポリシー */}
                    <section className="my-6">
                        <h2 className="text-xl font-bold m-1">
                            プライバシーポリシー
                        </h2>

                        <h3 className="text-lg font-semibold mt-4">
                            個人情報の取り扱い
                        </h3>

                        <p className="mt-2">
                            当サイトでは、お問い合わせの際に、氏名やメールアドレスなどの個人情報を入力いただく場合があります。
                            取得した個人情報は、お問い合わせへの回答や必要な連絡のために利用し、法令に基づく場合を除き、本人の同意なく第三者に提供することはありません。
                        </p>

                        <h3 className="text-lg font-semibold mt-4">
                            Cookieについて
                        </h3>

                        <p className="mt-2">
                            当サイトでは、アクセス解析や広告配信などの目的でCookieを使用する場合があります。
                            Cookieによって収集される情報には、個人を直接特定する情報は含まれません。
                            Cookieの使用を望まない場合は、ブラウザの設定により無効にすることができます。
                            ただし、一部のサービスが正常に利用できなくなる場合があります。
                        </p>

                        <h3 className="text-lg font-semibold mt-4">
                            アクセス解析について
                        </h3>

                        <p className="mt-2">
                            当サイトでは、Googleが提供するGoogle Analyticsなどのアクセス解析ツールを利用する場合があります。
                            これらのツールはCookieを使用してトラフィックデータを収集します。
                            収集されるデータは匿名であり、個人を特定するものではありません。
                        </p>

                        <p className="mt-2">
                            Googleによるデータの取り扱いについては、
                            <a
                                href="https://policies.google.com/technologies/partner-sites?hl=ja"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-700 hover:opacity-70"
                            >
                                Googleのサービスを使用するサイトやアプリから収集した情報のGoogleによる使用
                            </a>
                            をご確認ください。
                        </p>

                        <h3 className="text-lg font-semibold mt-4">
                            第三者配信広告について
                        </h3>

                        <p className="mt-2">
                            Googleなどの第三者配信事業者は、Cookieを使用して、ユーザーが当サイトや他のウェブサイトに過去にアクセスした際の情報に基づき広告を配信する場合があります。
                        </p>

                        <p className="mt-2">
                            Googleによる広告Cookieの使用については、
                            <a
                                href="https://policies.google.com/technologies/ads?hl=ja"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-700 hover:opacity-70"
                            >
                                Googleの広告に関するポリシー
                            </a>
                            をご確認ください。
                        </p>

                        <p className="mt-2">
                            ユーザーは、
                            <a
                                href="https://adssettings.google.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-700 hover:opacity-70"
                            >
                                Googleの広告設定
                            </a>
                            からパーソナライズド広告を無効にすることができます。
                        </p>

                        <h3 className="text-lg font-semibold mt-4">
                            プライバシーポリシーの変更
                        </h3>

                        <p className="mt-2">
                            当サイトは、法令の改正やサービス内容の変更などに応じて、本ポリシーの内容を適宜見直し、変更することがあります。
                            変更後のポリシーは、本ページに掲載した時点から適用されます。
                        </p>
                    </section>

                    {/* 運営者情報 */}
                    <section className="my-6">
                        <h2 className="text-xl font-bold m-1">
                            運営者情報
                        </h2>

                        <p className="mt-2">
                            運営者：YAMAORI管理人
                        </p>

                        <p className="mt-2">
                            お問い合わせ：
                            <Link
                                href="/contact"
                                className="text-blue-700 hover:opacity-70"
                            >
                                お問い合わせフォーム
                            </Link>
                        </p>
                    </section>

                </main>

                <Aside />
            </div>
        </>
    );
}
