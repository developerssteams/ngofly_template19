import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Home() {
  const ref = usePage("home");
  return (
    <div ref={ref} data-page="home">
      <section className="l-hero">
        <div className="w">
          <div className="l-hg">
            <div>
              <span className="l-pill">Verified causes · Transparent impact</span>
              <h1>
                Every person deserves{" "}
                <u>
                  <em>food,</em>
                </u>{" "}
                shelter and dignity.
              </h1>
              <p>
                We reach people in need with food, education and a way back to a stable life. Your donation goes
                straight to the cause you choose.
              </p>
              <div className="l-cta">
                <Link to="/campaigns" className="l-btn">
                  Donate to a cause
                </Link>
                <Link to="/about" className="l-btn o">
                  About our work
                </Link>
              </div>
            </div>
            <div className="l-art" aria-hidden="false">
              <div className="l-c4"></div>
              <div className="l-c5"></div>
              <div className="l-c1">
                <img src="/images/schoolgirls.jpg" alt="Schoolgirls going to school" />
              </div>
              <div className="l-c3"></div>
              <div className="l-c2">
                <img src="/images/girls-reading.jpg" alt="Girls reading a book" />
              </div>
              <div className="l-c6"></div>
              <div className="l-seal">
                80G<small>tax receipt</small>
              </div>
            </div>
          </div>
          <div className="l-sg">
            <div>
              <b>12,500+</b>
              <span>Lives impacted</span>
            </div>
            <div>
              <b>3.2 lakh+</b>
              <span>Meals served</span>
            </div>
            <div>
              <b>48+</b>
              <span>Campaigns completed</span>
            </div>
            <div>
              <b>260+</b>
              <span>Volunteers</span>
            </div>
          </div>
        </div>
      </section>
      <div className="l-mq" aria-hidden="true">
        <div className="l-mqt">
          <span>Food</span>
          <b>✺</b>
          <span>Education</span>
          <b>✺</b>
          <span>Shelter</span>
          <b>✺</b>
          <span>Dignity</span>
          <b>✺</b>
          <span>Food</span>
          <b>✺</b>
          <span>Education</span>
          <b>✺</b>
          <span>Shelter</span>
          <b>✺</b>
          <span>Dignity</span>
          <b>✺</b>
          <span>Food</span>
          <b>✺</b>
          <span>Education</span>
          <b>✺</b>
          <span>Shelter</span>
          <b>✺</b>
          <span>Dignity</span>
          <b>✺</b>
          <span>Food</span>
          <b>✺</b>
          <span>Education</span>
          <b>✺</b>
          <span>Shelter</span>
          <b>✺</b>
          <span>Dignity</span>
          <b>✺</b>
          <span>Food</span>
          <b>✺</b>
          <span>Education</span>
          <b>✺</b>
          <span>Shelter</span>
          <b>✺</b>
          <span>Dignity</span>
          <b>✺</b>
          <span>Food</span>
          <b>✺</b>
          <span>Education</span>
          <b>✺</b>
          <span>Shelter</span>
          <b>✺</b>
          <span>Dignity</span>
          <b>✺</b>
          <span>Food</span>
          <b>✺</b>
          <span>Education</span>
          <b>✺</b>
          <span>Shelter</span>
          <b>✺</b>
          <span>Dignity</span>
          <b>✺</b>
          <span>Food</span>
          <b>✺</b>
          <span>Education</span>
          <b>✺</b>
          <span>Shelter</span>
          <b>✺</b>
          <span>Dignity</span>
          <b>✺</b>
        </div>
      </div>
      <section className="l-sec">
        <div className="w">
          <div className="l-sh">
            <div>
              <span className="l-ey">Featured campaigns</span>
              <h2 className="l-h">
                Urgent needs you can <em>support today</em>
              </h2>
            </div>
            <Link to="/campaigns" className="l-btn b s">
              All campaigns
            </Link>
          </div>
          <div className="l-cg">
            <article className="l-cc">
              <div className="l-cm">
                <img src="/images/grain-hands.jpg" alt="Food and learning for children in need" />
                <b>60%</b>
              </div>
              <small>Food · 214 donors</small>
              <h3>Food and learning for children in need</h3>
              <div className="l-seg">
                <i style={{ width: "60%" }}></i>
              </div>
              <div className="l-mt">
                <span>
                  <b>₹1,80,000</b> raised
                </span>
                <span>Goal ₹3,00,000</span>
              </div>
              <Link to="/campaigns" className="l-btn s">
                Donate Now
              </Link>
            </article>
            <article className="l-cc">
              <div className="l-cm">
                <img src="/images/tree-plantation.jpg" alt="Plant a tree with every child in our community" />
                <b>45%</b>
              </div>
              <small>Environment · 96 donors</small>
              <h3>Plant a tree with every child in our community</h3>
              <div className="l-seg">
                <i style={{ width: "45%" }}></i>
              </div>
              <div className="l-mt">
                <span>
                  <b>₹67,500</b> raised
                </span>
                <span>Goal ₹1,50,000</span>
              </div>
              <Link to="/campaigns" className="l-btn s">
                Donate Now
              </Link>
            </article>
            <article className="l-cc">
              <div className="l-cm">
                <img src="/images/unity-globe.jpg" alt="Join hands for our community relief fund" />
                <b>55%</b>
              </div>
              <small>Disaster relief · 158 donors</small>
              <h3>Join hands for our community relief fund</h3>
              <div className="l-seg">
                <i style={{ width: "55%" }}></i>
              </div>
              <div className="l-mt">
                <span>
                  <b>₹2,75,000</b> raised
                </span>
                <span>Goal ₹5,00,000</span>
              </div>
              <Link to="/campaigns" className="l-btn s">
                Donate Now
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="l-sec" style={{ background: "#E7EEF4" }}>
        <div className="w">
          <div className="l-sh">
            <div>
              <span className="l-ey">Our services</span>
              <h2 className="l-h">
                Where your support <em>goes</em>
              </h2>
            </div>
          </div>
          <div className="l-bn">
            <div className="l-tl">
              <i>01</i>
              <h3>Food distribution</h3>
              <p>Ration kits and fresh meals for families and children who would otherwise go hungry.</p>
              <img src="/images/grain-hands.jpg" alt="" />
            </div>
            <div className="l-tl">
              <i>02</i>
              <h3>Education support</h3>
              <p>Free daily classes for children who cannot reach or afford a school.</p>
              <img src="/images/outdoor-class.jpg" alt="" />
            </div>
            <div className="l-tl">
              <i>03</i>
              <h3>Girl child education</h3>
              <p>Books, uniforms and fees so that girls stay in school and finish their studies.</p>
              <img src="/images/schoolgirls.jpg" alt="" />
            </div>
            <div className="l-tl">
              <i>04</i>
              <h3>Community learning centres</h3>
              <p>Open-air and village classrooms run by trained local volunteers.</p>
              <img src="/images/open-class.jpg" alt="" />
            </div>
            <div className="l-tl">
              <i>05</i>
              <h3>Women empowerment</h3>
              <p>Self-help groups, skill training and savings support that help women earn independently.</p>
              <img src="/images/women-group.jpg" alt="" />
            </div>
            <div className="l-tl">
              <i>06</i>
              <h3>Tree plantation</h3>
              <p>Plantation drives with children that make neighbourhoods greener and healthier.</p>
              <img src="/images/tree-plantation.jpg" alt="" />
            </div>
          </div>
        </div>
      </section>
      <section className="l-sec" id="how">
        <div className="w">
          <div className="l-sh">
            <div>
              <span className="l-ey">How it works</span>
              <h2 className="l-h">
                Four simple steps to make <em>an impact</em>
              </h2>
            </div>
          </div>
          <div className="l-stp">
            <div className="l-sp">
              <b>1</b>
              <h3>Find your cause</h3>
              <p>Browse verified campaigns and pick the one closest to your heart.</p>
            </div>
            <div className="l-sp">
              <b>2</b>
              <h3>Make your donation</h3>
              <p>Pay securely by UPI, card or net banking and get your 80G receipt.</p>
            </div>
            <div className="l-sp">
              <b>3</b>
              <h3>We deliver the help</h3>
              <p>Our team takes your support to the people who need it on the ground.</p>
            </div>
            <div className="l-sp">
              <b>4</b>
              <h3>See your impact</h3>
              <p>Receive photos and updates showing exactly what your donation did.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="l-sec" style={{ background: "#E7EEF4" }}>
        <div className="w l-ab">
          <div className="l-ai">
            <img src="/images/volunteer-reading.jpg" alt="Volunteer reading a book with a group of children" />
          </div>
          <div>
            <span className="l-ey">Who we are</span>
            <h2 className="l-h" style={{ fontSize: "clamp(32px,3.6vw,51px)" }}>
              Built on trust, run with <em>full transparency</em>
            </h2>
            <p className="l-mu" style={{ marginTop: "20px" }}>
              We began as a handful of volunteers serving hot meals on weekends. Today we run food drives, open-air
              classes and women's self-help groups in the neighbourhoods that need them most.
            </p>
            <div className="l-ft">
              <div>
                <b>Verified causes</b>
                <span>Each campaign is checked before it goes live.</span>
              </div>
              <div>
                <b>80G tax benefit</b>
                <span>Instant receipt for your tax deduction.</span>
              </div>
              <div>
                <b>Live impact updates</b>
                <span>Photos and reports from the field.</span>
              </div>
              <div>
                <b>Secure giving</b>
                <span>Trusted payment gateway, safe checkout.</span>
              </div>
            </div>
            <Link to="/about" className="l-btn b">
              Know more about us
            </Link>
          </div>
        </div>
      </section>
      <section className="l-sec">
        <div className="w">
          <div className="l-sh">
            <div>
              <span className="l-ey">Monthly giving</span>
              <h2 className="l-h">
                Become a monthly <em>hero for a child</em>
              </h2>
            </div>
            <p className="l-mu" style={{ maxWidth: "360px", margin: "0" }}>
              A small gift every month lets us plan food and classes in advance. Change or cancel it any time.
            </p>
          </div>
          <div className="l-pg">
            <div className="l-pl">
              <small>Supporter</small>
              <b>₹500</b>
              <span>Ration support for one child · per month</span>
              <Link to="/campaigns" className="l-btn s b" style={{ alignSelf: "flex-start" }}>
                Start giving
              </Link>
            </div>
            <div className="l-pl hot">
              <small>Sustainer · most chosen</small>
              <b>₹1,000</b>
              <span>Ration and a school kit for one child · per month</span>
              <Link to="/campaigns" className="l-btn s" style={{ alignSelf: "flex-start" }}>
                Start giving
              </Link>
            </div>
            <div className="l-pl">
              <small>Champion</small>
              <b>₹2,500</b>
              <span>Food and classes for a small group · per month</span>
              <Link to="/campaigns" className="l-btn s b" style={{ alignSelf: "flex-start" }}>
                Start giving
              </Link>
            </div>
            <div className="l-pl">
              <small>Guardian</small>
              <b>₹5,000</b>
              <span>A full month of one open class · per month</span>
              <Link to="/campaigns" className="l-btn s b" style={{ alignSelf: "flex-start" }}>
                Start giving
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="l-sec" style={{ background: "#E7EEF4" }}>
        <div className="w">
          <div className="l-sh">
            <div>
              <span className="l-ey">Our donors</span>
              <h2 className="l-h">
                People who made it <em>possible</em> <small className="smp">sample</small>
              </h2>
            </div>
            <p className="l-mu" style={{ margin: "0" }}>
              <b style={{ color: "#12263A" }}>1,840+</b> donors · <b style={{ color: "#12263A" }}>₹38.6 lakh</b> given
            </p>
          </div>
          <div className="l-dn">
            <div className="l-dp">
              <em>A</em>
              <div>
                <strong>Anonymous donor</strong>
                <small>Food and learning · Today</small>
              </div>
              <b>₹500</b>
            </div>
            <div className="l-dp">
              <em>P</em>
              <div>
                <strong>Priya S.</strong>
                <small>Plant a tree · Yesterday</small>
              </div>
              <b>₹2,500</b>
            </div>
            <div className="l-dp">
              <em>R</em>
              <div>
                <strong>Rahul M.</strong>
                <small>Relief fund · 2 days ago</small>
              </div>
              <b>₹1,100</b>
            </div>
            <div className="l-dp">
              <em>A</em>
              <div>
                <strong>Anonymous donor</strong>
                <small>Open-air classes · 3 days ago</small>
              </div>
              <b>₹251</b>
            </div>
            <div className="l-dp">
              <em>S</em>
              <div>
                <strong>Sunita D.</strong>
                <small>School kits for girls · Last week</small>
              </div>
              <b>₹5,000</b>
            </div>
          </div>
        </div>
      </section>
      <section className="l-sec">
        <div className="w">
          <div className="l-sh">
            <div>
              <span className="l-ey">Donor stories</span>
              <h2 className="l-h">
                What our donors <em>say</em> <small className="smp">sample</small>
              </h2>
            </div>
          </div>
          <div className="l-qs">
            <figure className="l-q">
              <blockquote>
                I sponsor a school kit every month. The photos and the receipt reach me on time, every time.
              </blockquote>
              <figcaption>
                Anita R.<span>Jaipur</span>
              </figcaption>
            </figure>
            <figure className="l-q">
              <blockquote>
                We donated on my father's birthday. The team shared pictures from the food drive the same week.
              </blockquote>
              <figcaption>
                Vikram J.<span>Pune</span>
              </figcaption>
            </figure>
            <figure className="l-q">
              <blockquote>
                Small amount, but I can see exactly where it went. That is why I keep giving here.
              </blockquote>
              <figcaption>
                Meera K.<span>Delhi</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="ip-sec ip-tint mb-sec" id="member-plan">
        <div className="w">
          <div className="mb-head">
            <span className="ip-ey">Membership plan</span>
            <h2>Pick a plan and start your journey</h2>
          </div>
          <div className="mb-card">
            <img src="/images/unity-globe.jpg" alt="Hands joined around a globe" />
            <div className="mb-txt">
              <h3>Be a part of change with our membership plans</h3>
              <p>
                When you join as a member, you don't just support us financially. You become a part of our mission to
                bring positive change in society. Your membership helps us run projects, support underprivileged
                communities and continue our efforts for a better tomorrow. Select a plan that suits you and walk with
                us on this journey of hope and impact.
              </p>
              <Link to="/membership" className="ip-btn">
                Explore Plan &nbsp;→
              </Link>
              <span className="mb-no" aria-hidden="true">
                01
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="l-sec" style={{ paddingTop: "0" }}>
        <div className="w">
          <div className="l-nl">
            <h2>Get impact stories and new campaigns in your inbox.</h2>
            <form style={{ flex: "1 1 360px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <label htmlFor="lnl" style={{ position: "absolute", left: "-9999px" }}>
                Email address
              </label>
              <input id="lnl" type="email" placeholder="name@email.com" />
              <button type="button" className="l-btn" style={{ fontFamily: "'Epilogue',sans-serif" }}>
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default memo(Home);
