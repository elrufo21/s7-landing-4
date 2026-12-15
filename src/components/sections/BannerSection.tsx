import { Autoplay, EffectFade, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { bannerSlides } from '../../data/landingData';

export function BannerSection() {
  return (
    <div className="banner-area banner-style-one shadow zoom-effect overflow-hidden text-light">
      <div className="banner-fade position-relative">
        <Swiper
          modules={[Autoplay, EffectFade, Navigation]}
          effect="fade"
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          navigation={{
            prevEl: '.banner-fade .swiper-button-prev',
            nextEl: '.banner-fade .swiper-button-next',
          }}
        >
          {bannerSlides.map((slide) => (
            <SwiperSlide key={slide.title} className="banner-style-one">
              <div
                className="banner-thumb bg-cover shadow theme"
                style={{ backgroundImage: `url(${slide.bgImage})` }}
              />
              <div className="container">
                <div className="row align-center">
                  <div className="col-xl-8 offset-xl-4">
                    <div className="content">
                      <h4>{slide.subtitle}</h4>
                      <h2>{slide.title}</h2>
                      <div className="button mt-40">
                        <a className="btn btn-theme btn-md radius animation" href={slide.ctaHref}>
                          {slide.ctaLabel}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="banner-shape-bg">
                <img src={slide.shapeImage} alt="Shape" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="swiper-button-prev" role="button" aria-label="Previous slide">
          <i className="fas fa-angle-left" />
        </div>
        <div className="swiper-button-next" role="button" aria-label="Next slide">
          <i className="fas fa-angle-right" />
        </div>
      </div>
    </div>
  );
}
