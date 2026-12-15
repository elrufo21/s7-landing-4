import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { testimonialsTwoData } from '../../data/landingData';

export function TestimonialsSection() {
  return (
    <div
      className="testimonials-style-two-area bg-dark default-padding-top half-shape-light-bottom"
      style={{ backgroundImage: `url(${testimonialsTwoData.bgImage})` }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <div className="site-heading text-light text-center">
              <h4 className="sub-title">{testimonialsTwoData.subTitle}</h4>
              <h2 className="title split-text">{testimonialsTwoData.title}</h2>
              <div className="devider" />
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="testimonial-style-two-carousel swiper">
              <Swiper
                modules={[Autoplay, Pagination]}
                slidesPerView={2}
                spaceBetween={30}
                loop
                autoplay={{ delay: 4500, disableOnInteraction: false }}
                pagination={{ el: '.testimonial-style-two-carousel .swiper-pagination', clickable: true }}
                breakpoints={{
                  0: { slidesPerView: 1, spaceBetween: 16 },
                  992: { slidesPerView: 2, spaceBetween: 30 },
                }}
              >
                {testimonialsTwoData.items.map((item) => (
                  <SwiperSlide key={item.author}>
                    <div className="testimonial-style-two">
                      <img src={testimonialsTwoData.quoteImage} alt="Quote" />
                      <div className="top-info">
                        <h3>{item.title}</h3>
                        <div className="testimonial-rating">
                          <i className="fas fa-star" />
                          <i className="fas fa-star" />
                          <i className="fas fa-star" />
                          <i className="fas fa-star" />
                          <i className="fas fa-star-half-alt" />
                        </div>
                      </div>
                      <div className="info">
                        <p>{item.quote}</p>
                      </div>
                      <div className="provider">
                        <div className="content">
                          <h4>{item.author}</h4>
                          <span>{item.country}</span>
                        </div>
                        <div className="thumb">
                          <img src={item.logo} alt={item.author} />
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="swiper-pagination" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
