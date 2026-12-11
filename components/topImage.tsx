'use client'

import Image from "next/image";

const TopImage = () => {
    return (
        <div className="relative">
            <Image
                src={"/images/topImage.png"}
                alt="YAMAORIのメインビジュアル"
                width={4000}
                height={2232}
                className="w-full"
            />
            <div className="absolute top-8 left-8 md:top-10 md:left-32">

                <img src="/images/titleLogo.svg" alt="YAMAORI" className="h-8 md:h-24 w-auto" />
                <h1 className="sr-only">YAMAORI</h1>
            </div>
            <h2 className="hidden md:block absolute right-40 top-4 font-serif text-6xl text-text tracking-widest leading-normal [writing-mode:vertical-rl]">生きるには、<br /><span className="text-8xl font-bold">山</span>や<span className="text-8xl font-bold">自然</span>との<br />関りから得られる<br /><span className="text-8xl font-bold">心</span>にくべる<span className="text-8xl font-bold">薪</span>が<br />必要なんです。</h2>
            <h2 className="block md:hidden absolute right-16 top-8 font-serif text-sm text-text tracking-widest leading-relaxed [writing-mode:vertical-rl]">生きるには、<br /><span className="text-lg font-bold">山</span>や<span className="text-lg font-bold">自然</span>との<br />関りから得られる<br /><span className="text-lg font-bold">心</span>にくべる<span className="text-lg font-bold">薪</span>が<br />必要なんです。</h2>
        </div>

    )
};
export default TopImage;