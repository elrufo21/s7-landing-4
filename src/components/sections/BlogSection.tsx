import { blogData } from '../../data/landingData';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function BlogSection() {
  return (
    <div
      id="blog"
      className="home-blog-area default-padding bottom-less bg-gray bg-cover"
      style={{ backgroundImage: `url(${blogData.bgImage})` }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <div className="site-heading text-center">
              <h4 className="sub-title">{blogData.subTitle}</h4>
              <h2 className="title split-text">{blogData.title}</h2>
              <div className="devider" />
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          {blogData.posts.map((post) => (
            <div key={post.title} className="col-xl-4 col-md-6 mb-30">
              <RevealOnScroll delay={post.delay}>
                <div className="blog-style-one">
                  <div className="thumb">
                    <a href={post.href}>
                      <img src={post.image} alt={post.title} />
                    </a>
                  </div>
                  <div className="info">
                    <div className="blog-meta">
                      <ul>
                        <li>
                          <span>By </span>
                          <a href={post.href}>{post.author}</a>
                        </li>
                        <li>{post.date}</li>
                      </ul>
                    </div>
                    <h4>
                      <a href={post.href}>{post.title}</a>
                    </h4>
                    <a href={post.href} className="btn-animate">
                      <span className="circle">
                        <span className="icon arrow" />
                      </span>
                      <span className="button-text">Read More</span>
                    </a>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
