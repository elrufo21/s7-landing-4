import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { bannerData } from '../../data/landingData';

export function BannerSection() {
  return (
    <div
      className="banner-area banner-style-two content-right overflow-hidden bg-cover"
      style={{ backgroundImage: `url(${bannerData.bgImage})` }}
    >
      <div className="banner-style-two-carousel position-relative">
        <Swiper
          modules={[Autoplay, Navigation]}
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          navigation={{
            prevEl: '.banner-style-two-carousel .swiper-button-prev',
            nextEl: '.banner-style-two-carousel .swiper-button-next',
          }}
        >
          {bannerData.slides.map((slide) => (
            <SwiperSlide key={slide.titleLine1} className="banner-style-two">
              <div className="container">
                <div className="row align-center">
                  <div className="col-xl-7 col-lg-9">
                    <div className="content">
                      <h2>
                        {slide.titleLine1} <br /> {slide.titleLine2}
                      </h2>
                      <p>{slide.description}</p>
                      <div className="button">
                        <a className="btn btn-theme btn-md radius animation" href={slide.ctaHref}>
                          {slide.ctaLabel}
                        </a>
                      </div>
                      <div className="shape-circle" />
                    </div>
                  </div>
                </div>
                <div className="banner-thumb">
                  <img src={slide.illustration} alt={slide.titleLine1} />
                </div>
              </div>
              <div
                className="banner-shape-right"
                style={{ backgroundImage: `url(${slide.shapeImage})` }}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="swiper-nav-left">
          <div className="swiper-button-prev" role="button" aria-label="Previous slide">
            <i className="fas fa-angle-left" />
          </div>
          <div className="swiper-button-next" role="button" aria-label="Next slide">
            <i className="fas fa-angle-right" />
          </div>
        </div>
      </div>
    </div>
  );
}
