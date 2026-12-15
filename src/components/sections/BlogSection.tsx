import { blogTwoData } from '../../data/landingData';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function BlogSection() {
  const { featured, secondary } = blogTwoData;

  return (
    <div id="blog" className="home-blog-area default-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <div className="site-heading text-center">
              <h4 className="sub-title">{blogTwoData.subTitle}</h4>
              <h2 className="title split-text">{blogTwoData.title}</h2>
              <div className="devider" />
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <RevealOnScroll>
              <div className="blog-style-one solid">
                <div className="thumb">
                  <img src={featured.image} alt={featured.title} />
                  <div className="tags">
                    <a href={featured.href}>{featured.tag}</a>
                  </div>
                  <div className="info">
                    <div className="blog-meta">
                      <ul>
                        <li>
                          <a href={featured.href}>
                            <i className="fas fa-user" /> {featured.author}
                          </a>
                        </li>
                        <li>{featured.date}</li>
                      </ul>
                    </div>
                    <h4>
                      <a href={featured.href}>{featured.title}</a>
                    </h4>
                    {featured.excerpt && <p>{featured.excerpt}</p>}
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <div className="col-lg-6 mt-md-30 mt-xs-30">
            {secondary.map((post, idx) => (
              <RevealOnScroll key={post.title} delay={post.delay}>
                <div className={`blog-style-one solid ${idx === 0 ? 'mb-30' : ''}`}>
                  <div className="thumb">
                    <img src={post.image} alt={post.title} />
                    <div className="tags">
                      <a href={post.href}>{post.tag}</a>
                    </div>
                    <div className="info">
                      <div className="blog-meta">
                        <ul>
                          <li>
                            <a href={post.href}>
                              <i className="fas fa-user" /> {post.author}
                            </a>
                          </li>
                          <li>{post.date}</li>
                        </ul>
                      </div>
                      <h4>
                        <a href={post.href}>{post.title}</a>
                      </h4>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
