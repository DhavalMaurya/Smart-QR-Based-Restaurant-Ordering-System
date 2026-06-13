// components/landing/Showcase.tsx
import ShowcaseCard from "./ShowcaseCard";

export default function Showcase() {
  return (
    <section className="py-20 bg-background-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text-light">
            Take a Peek: QRMenu in Action!
          </h2>
          <p className="mt-4 text-xl text-subtext-light">
            A little glimpse into our fun and intuitive platform.
          </p>
        </div>
        
        {/* These images are placeholders. We're using the domain
             we already added to next.config.mjs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ShowcaseCard
            imgSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuBVQszDYw2CBLbvvm5fZQhKRhCcDDbwGAaWwunw62PyCukQp2Fk_5sXOPFFQARBtMExESENNKHiayOYrgu4zTGa-Fo7auNlzehTXCxPZTNoCTpe9PkgHWpBaw5flzy5asXiWAVbeDdak1wciWoDYR77hAbdI1Y4LdChUDP_Dr_c9oISIuzzfeubS8A3hptq43tAp96ALSWel_Sxge6GHF031GUiHlcxC4120Jn5Pparb69r5VhAlyLQqoNZdSGJB0VYbvUAoRMBuLpt"
            title="Your Cafe's Command Center" />
          
          <ShowcaseCard
            imgSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuAaVLa4swc3Ay-61t-dhjkcRaOe1Zq1pZdSS1Iz6WJBSNnzDQGp-XV2jiIZrU5dicawGXAhPVYSEWyzqI9sqeFod8MdfmBdSUNftWkT-ObpTwVTDGSw3kK_MksKBlIU4DKthqUHMPNTUSbKFY2ZXLHlJN9Qhy28a5H5KFsw3LbTn4TzzyCPCP84DU6V3E8lIMgUYKyagL-k7x6TcdvWBumxRXnnCww5vwm8Gsx6MThZnswk4APklji1660qI3sRuLE3WzFZ1M_hLddS"
            title="Customer's Happy Menu View" />
          
          <ShowcaseCard
            imgSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuAbpnEtdxNTd9nMW7G_c5mEyi2wgsJU-PptjnNX3C3xKdOqP6jotuxKOOf0OLFhdSBDHXUI4Ot7lRQqw_8PwdPMaYnjcGdjoNGAt7QwEz7wPApLWEQT92-WITAAHJ3bQoODm50Xc_PU0IC82ULT8EIRDIHp_yTAnyvXKU02DMq81cCixLg2MkV6P7ieCCV8LicHq4Er2YXzoolooHfVoIEmcLGCxt_Yt3WWppb91FktuSo3Vk6fAShsWcha2Zqc850x9C1B1h-6jMMx"
            title="The Kitchen's Order Spot" />
          
        </div>
      </div>
    </section>);

}