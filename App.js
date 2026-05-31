
import './App.css';
import image1 from "../src/assests/1.webp"
import image2 from "../src/assests/2.webp"
import image3 from "../src/assests/3.webp"
import image4 from "../src/assests/4.webp"
import image5 from "../src/assests/5.webp"
import image6 from "../src/assests/6.webp"
import pimage1 from "../src/assests/p-1.webp"
import pimage2 from "../src/assests/p-2.webp"
import pimage3 from "../src/assests/p-3.webp"
import pimage4 from "../src/assests/p-4.webp"



  const terms = [
    {
      title: "AI",
      desc: "Artificial Intelligence — systems that simulate human intelligence and learning.",
    },
    {
      title: "Machine Learning",
      desc: "A branch of AI where systems learn patterns from data.",
    },
    {
      title: "Deep Learning",
      desc: "Advanced machine learning using neural networks with multiple layers.",
    },
    {
      title: "Neural Network",
      desc: "A computational model inspired by the human brain.",
    },
    {
      title: "Big Data",
      desc: "Large datasets used for analytics, AI training, and predictions.",
    },
    {
      title: "Natural Language Processing",
      desc: "Technology that helps machines understand human language.",
    },
    {
      title: "Computer Vision",
      desc: "AI field focused on image and video understanding.",
    },
    {
      title: "Cloud Computing",
      desc: "Delivery of computing services over the internet.",
    },
    {
      title: "Cybersecurity",
      desc: "Protection of systems, networks, and data from attacks.",
    },
    {
      title: "Blockchain",
      desc: "A decentralized digital ledger technology.",
    },
  ];


function App() {
  return (
    <div className="App">
  
  {/* header */}



         <div className='top-header'>
           <div className='btn-header'>
          <button className='company-name'><i class="bi bi-facebook"></i> <span> Flip CART</span></button>
          <button className='travel'><i class="bi bi-airplane"></i> <span> Travel</span></button>
          </div>

          <div className='location-header'>
            <span className='not-found'><i class="bi bi-geo-alt"></i> <span>Location not set</span></span>
            <span className='founded'> <span>Select delivery location</span> <i class="bi bi-chevron-right"></i></span>

          </div>



         </div>




{/* slider one */}

<div
  id="carouselExample"
  className="carousel slide"
  data-bs-ride="carousel"
>

  <div className="carousel-inner">

    <div className="carousel-item active">
      <div className="container-fluid">
        <div className="row">

          <div className="col-md-4">
            <img
              className="d-block w-100"
              src={image1}
              alt=""
            />
          </div>

          <div className="col-md-4">
            <img
              className="d-block w-100"
              src={image2}
              alt=""
            />
          </div>

          <div className="col-md-4">
            <img
              className="d-block w-100"
              src={image3}
              alt=""
            />
          </div>

        </div>
      </div>
    </div>

    <div className="carousel-item">
      <div className="container-fluid">
        <div className="row">

          <div className="col-md-4">
            <img
              className="d-block w-100"
              src={image4}
              alt=""
            />
          </div>

          <div className="col-md-4">
            <img
              className="d-block w-100"
              src={image5}
              alt=""
            />
          </div>

          <div className="col-md-4">
            <img
              className="d-block w-100"
              src={image6}
              alt=""
            />
          </div>

        </div>
      </div>
    </div>

  </div>

  {/* Prev Button */}
  <button
    className="carousel-control-prev"
    type="button"
    data-bs-target="#carouselExample"
    data-bs-slide="prev"
  >
    <span className="carousel-control-prev-icon"></span>
  </button>

  {/* Next Button */}
  <button
    className="carousel-control-next"
    type="button"
    data-bs-target="#carouselExample"
    data-bs-slide="next"
  >
    <span className="carousel-control-next-icon"></span>
  </button>

</div>



{/* slider 2 */}

<section className='main-section'>
<div className='slider-main-section'>
  <h2>Shop for a Cool Summer</h2>


  <div id="productCarousel" className="carousel slide" data-bs-ride="carousel">

      <div className="carousel-inner">

        {/* Slide 1 */}
        <div className="carousel-item active">
          <div className="container-fluid py-4">
            <div className="row">

              {/* Card 1 */}
              <div className="col-md-4">
                <div className="card">
                  <img src={pimage1} alt="" />
                  <div className="card-body">
                    <h5 className="card-title">Product 1</h5>
                    <p className="card-text">$120</p>
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="col-md-4">
                <div className="card">
                  <img src={pimage2} alt="" />
                  <div className="card-body">
                    <h5 className="card-title">Product 2</h5>
                    <p className="card-text">$150</p>
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="col-md-4">
                <div className="card">
                  <img src={pimage3} alt="" />
                  <div className="card-body">
                    <h5 className="card-title">Product 3</h5>
                    <p className="card-text">$180</p>
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <div className="container-fluid py-4">
            <div className="row">

              <div className="col-md-4">
                <div className="card">
                  <img src={pimage4} alt="" />
                  <div className="card-body">
                    <h5 className="card-title">Product 4</h5>
                    <p className="card-text">$200</p>
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card">
                  <img src="https://picsum.photos/400/300?5" className="card-img-top" alt="" />
                  <div className="card-body">
                    <h5 className="card-title">Product 5</h5>
                    <p className="card-text">$220</p>
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card">
                  <img src="https://picsum.photos/400/300?6" className="card-img-top" alt="" />
                  <div className="card-body">
                    <h5 className="card-title">Product 6</h5>
                    <p className="card-text">$250</p>
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Controls */}
      <button className="carousel-control-prev" type="button" data-bs-target="#productCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#productCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>

    </div>
</section>










{/* slider no 3 */}




<section className='main-section-third my-5'>
  <div className='slider-main-section-third'>
    <h2>Shop for a Cool Summer</h2>

    <div id="productCarousel3" className="carousel slide" data-bs-ride="carousel">

      <div className="carousel-inner">

        {/* Slide 1 */}
        <div className="carousel-item active">
          <div className="container-fluid py-4">
            <div className="row">

              <div className="col-md-4">
                <div className="card">
                  <img src={pimage1} alt="" />
                  <div className="card-body">
                    <h5 className="card-title">Product 1</h5>
                    <p className="card-text">$120</p>
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card">
                  <img src={pimage2} alt="" />
                  <div className="card-body">
                    <h5 className="card-title">Product 2</h5>
                    <p className="card-text">$150</p>
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card">
                  <img src={pimage3} alt="" />
                  <div className="card-body">
                    <h5 className="card-title">Product 3</h5>
                    <p className="card-text">$180</p>
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <div className="container-fluid py-4">
            <div className="row">

              <div className="col-md-4">
                <div className="card">
                  <img src={pimage4} alt="" />
                  <div className="card-body">
                    <h5 className="card-title">Product 4</h5>
                    <p className="card-text">$200</p>
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card">
                  <img src="https://picsum.photos/400/300?5" className="card-img-top" alt="" />
                  <div className="card-body">
                    <h5 className="card-title">Product 5</h5>
                    <p className="card-text">$220</p>
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card">
                  <img src="https://picsum.photos/400/300?6" className="card-img-top" alt="" />
                  <div className="card-body">
                    <h5 className="card-title">Product 6</h5>
                    <p className="card-text">$250</p>
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Controls */}
      <button className="carousel-control-prev" type="button" data-bs-target="#productCarousel3" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#productCarousel3" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>

  </div>
</section>





{/* slider no 4 */}



 <section className='summer-section my-5'>

        <div className='summer-slider'>

          <h2>Shop for a Cool Summer</h2>

          <div
            id="summerProductCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
          >

            <div className="carousel-inner">

              {/* SLIDE 1 */}
              <div className="carousel-item active">
                <div className="container-fluid py-4">
                  <div className="row">

                    <div className="col-md-4">
                      <div className="card">
                        <img src={pimage1} className="card-img-top" alt="" />
                        <div className="card-body">
                          <h5 className="card-title">Product 1</h5>
                          <p className="card-text">$120</p>
                          <button className="btn btn-light">Buy Now</button>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="card">
                        <img src={pimage2} className="card-img-top" alt="" />
                        <div className="card-body">
                          <h5 className="card-title">Product 2</h5>
                          <p className="card-text">$150</p>
                          <button className="btn btn-light">Buy Now</button>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="card">
                        <img src={pimage3} className="card-img-top" alt="" />
                        <div className="card-body">
                          <h5 className="card-title">Product 3</h5>
                          <p className="card-text">$180</p>
                          <button className="btn btn-light">Buy Now</button>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* SLIDE 2 */}
              <div className="carousel-item">
                <div className="container-fluid py-4">
                  <div className="row">

                    <div className="col-md-4">
                      <div className="card">
                        <img src={pimage4} className="card-img-top" alt="" />
                        <div className="card-body">
                          <h5 className="card-title">Product 4</h5>
                          <p className="card-text">$200</p>
                          <button className="btn btn-light">Buy Now</button>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="card">
                        <img src="https://picsum.photos/400/300?5" className="card-img-top" alt="" />
                        <div className="card-body">
                          <h5 className="card-title">Product 5</h5>
                          <p className="card-text">$220</p>
                          <button className="btn btn-light">Buy Now</button>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="card">
                        <img src="https://picsum.photos/400/300?6" className="card-img-top" alt="" />
                        <div className="card-body">
                          <h5 className="card-title">Product 6</h5>
                          <p className="card-text">$250</p>
                          <button className="btn btn-light">Buy Now</button>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

            </div>

            {/* CONTROLS */}
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#summerProductCarousel"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon"></span>
            </button>

            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#summerProductCarousel"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon"></span>
            </button>

          </div>
        </div>

      </section>




      {/* slider no 5 */}

       <section className='summer-section my-5'>

        <div className='summer-slider'>

          <h2>Shop for a Cool Summer</h2>

          <div
            id="summerProductCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
          >

            <div className="carousel-inner">

              {/* SLIDE 1 */}
              <div className="carousel-item active">
                <div className="container-fluid py-4">
                  <div className="row">

                    <div className="col-md-4">
                      <div className="card">
                        <img src={pimage1} className="card-img-top" alt="" />
                        <div className="card-body">
                          <h5 className="card-title">Product 1</h5>
                          <p className="card-text">$120</p>
                          <button className="btn btn-light">Buy Now</button>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="card">
                        <img src={pimage2} className="card-img-top" alt="" />
                        <div className="card-body">
                          <h5 className="card-title">Product 2</h5>
                          <p className="card-text">$150</p>
                          <button className="btn btn-light">Buy Now</button>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="card">
                        <img src={pimage3} className="card-img-top" alt="" />
                        <div className="card-body">
                          <h5 className="card-title">Product 3</h5>
                          <p className="card-text">$180</p>
                          <button className="btn btn-light">Buy Now</button>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* SLIDE 2 */}
              <div className="carousel-item">
                <div className="container-fluid py-4">
                  <div className="row">

                    <div className="col-md-4">
                      <div className="card">
                        <img src={pimage4} className="card-img-top" alt="" />
                        <div className="card-body">
                          <h5 className="card-title">Product 4</h5>
                          <p className="card-text">$200</p>
                          <button className="btn btn-light">Buy Now</button>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="card">
                        <img src="https://picsum.photos/400/300?5" className="card-img-top" alt="" />
                        <div className="card-body">
                          <h5 className="card-title">Product 5</h5>
                          <p className="card-text">$220</p>
                          <button className="btn btn-light">Buy Now</button>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="card">
                        <img src="https://picsum.photos/400/300?6" className="card-img-top" alt="" />
                        <div className="card-body">
                          <h5 className="card-title">Product 6</h5>
                          <p className="card-text">$250</p>
                          <button className="btn btn-light">Buy Now</button>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

            </div>

            {/* CONTROLS */}
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#summerProductCarousel"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon"></span>
            </button>

            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#summerProductCarousel"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon"></span>
            </button>

          </div>
        </div>

      </section>



{/* slider no 6 */}



    <div className="trends-wrapper">

      {/* Header */}
      <div className="trends-header">
        <h2>Trends you may like</h2>
      </div>

      {/* Cards */}
      <div className="trends-container">

        <div className="trend-card">
          <img src={image1} alt="" />
          <p>Minimalist Decor</p>
        </div>

        <div className="trend-card">
          <img src={image2} alt="" />
          <p>ShortStyle</p>
        </div>

        <div className="trend-card">
          <img src={image3} alt="" />
          <p>ScallopBorder</p>
        </div>

        <div className="trend-card">
          <img src={image4} alt="" />
          <p>Baggy</p>
        </div>

      </div>

    </div>







    <div className="rOWPP0">
      <div className="a4jtpw">
        <div>

          <h1>Flipkart: India's Ultimate One-Stop Online Shopping Destination</h1>

          <p>
            Welcome to Flipkart, India's trusted and beloved e-commerce platform, revolutionising online shopping since 2007. With over 200 million users, 150 million+ products across 80+ categories, and a relentless focus on customer satisfaction, Flipkart isn't just an online store; it's your digital shopping companion.
          </p>

          <p>
            Be it the Flipkart app or the comprehensive Flipkart website, discover an unmatched universe of products, incredible Flipkart offers, blockbuster Flipkart sale events, and seamless service.
          </p>

          <p>
            From the latest gadgets to daily groceries, fashion must-haves to furniture solutions, Flipkart is your definitive destination for e-commerce in India.
          </p>

          <h2>What Can You Buy from Flipkart?</h2>

          <h3>Mobile and Electronics</h3>
          <p>
            Flipkart has a wide range of mobiles, laptops, tablets, Bluetooth speakers, headphones, cameras, and smart devices from top brands like Samsung, Apple, OnePlus, Xiaomi, Vivo, and Oppo.
          </p>

          <p>
            Explore accessories like back covers, screen protectors, chargers, power banks, smartwatches, and fitness bands.
          </p>

          <h3>Home and Kitchen Appliances</h3>
          <p>
            Discover Smart TVs, refrigerators, washing machines, air conditioners, microwaves, air fryers, mixers, coffee makers, irons, and air purifiers from trusted brands.
          </p>

          <h3>Fashion and Beauty</h3>
          <p>
            Explore clothing, footwear, handbags, watches, sunglasses, jewellery, skincare, makeup, haircare, and grooming products for men, women, and kids.
          </p>

          <h3>Home and Furniture</h3>
          <p>
            Find sofas, beds, dining tables, cupboards, modular kitchens, curtains, rugs, lamps, wall paintings, and decor items.
          </p>

          <h3>Daily Essentials</h3>
          <p>
            Order groceries, health products, baby care items, pet supplies, books, and daily household essentials at affordable prices.
          </p>

          <h3>Sports Equipment and Two Wheelers</h3>
          <p>
            Shop scooters, motorcycles, electric vehicles, fitness equipment, sports gear, gaming consoles, and musical instruments.
          </p>

          <h3>Gift Cards</h3>
          <p>
            Flipkart Gift Cards allow flexible shopping for birthdays, festivals, weddings, and corporate gifting.
          </p>

          <h2>Flipkart Loyalty and Rewards Program</h2>

          <h3>Earn SuperCoins</h3>
          <p>
            Earn SuperCoins on every purchase and redeem them for discounts, offers, subscriptions, and partner benefits.
          </p>

          <h3>Flipkart Plus</h3>
          <p>
            Flipkart Plus members get early sale access, more rewards, and exclusive deals.
          </p>

          <h3>Flipkart Black</h3>
          <p>
            Premium membership with YouTube Premium, travel perks, cashback, and priority support.
          </p>

          <h2>Payment and Affordability</h2>
          <p>No Cost EMI, Debit Card EMI, UPI, Pay Later, and multiple flexible payment options available.</p>

          <h2>Flipkart Flights</h2>
          <p>Search, compare, and book domestic flights at the best prices easily.</p>

          <h2>Flipkart Minutes</h2>
          <p>Get groceries, essentials, and gadgets delivered in minutes via hyperlocal dark stores.</p>

          <h2>Flipkart Reset and Exchange Program</h2>
          <p>Sell or exchange old devices and get instant value with doorstep pickup.</p>

          <h2>Flipkart Kilos</h2>
          <p>
            Shop groceries, fresh produce, snacks, beverages, and daily essentials delivered to your doorstep.
          </p>

          <h2>Why Choose Flipkart?</h2>

          <ul>
            <li>India’s largest product selection</li>
            <li>Best prices and frequent offers</li>
            <li>Fast and reliable delivery</li>
            <li>100% genuine products</li>
            <li>Secure payments</li>
            <li>24x7 customer support</li>
          </ul>

          <h2>Get Exclusive Offers</h2>
          <p>
            Enjoy Big Billion Days, End of Season Sale, GOAT Sale, and many more exciting shopping events.
          </p>

        </div>
      </div>
    </div>

















{/* footer */}








    <footer className="flipkart-styled-footer">
      {/* Top Section: Links Grid */}
      <div className="footer-top-grid">
        
        <div className="footer-column">
          <h3>ABOUT</h3>
          <a href="#contact">Contact Us</a>
          <a href="#about">About Us</a>
          <a href="#careers">Careers</a>
          <a href="#stories">Flipkart Stories</a>
          <a href="#press">Press</a>
          <a href="#corporate">Corporate Information</a>
        </div>

        <div className="footer-column">
          <h3>GROUP COMPANIES</h3>
          <a href="#myntra">Myntra</a>
          <a href="#cleartrip">Cleartrip</a>
          <a href="#shopsy">Shopsy</a>
        </div>

        <div className="footer-column">
          <h3>HELP</h3>
          <a href="#payments">Payments</a>
          <a href="#shipping">Shipping</a>
          <a href="#cancellation">Cancellation & Returns</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="footer-column">
          <h3>CONSUMER POLICY</h3>
          <a href="#returns">Cancellation & Returns</a>
          <a href="#terms">Terms Of Use</a>
          <a href="#security">Security</a>
          <a href="#privacy">Privacy</a>
          <a href="#sitemap">Sitemap</a>
          <a href="#grievance">Grievance Redressal</a>
          <a href="#epr">EPR Compliance</a>
        </div>

        {/* Mail Us Section with Vertical Divider Line via Border */}
        <div className="footer-column address-column border-left">
          <h3>Mail Us:</h3>
          <p>
            Flipkart Internet Private Limited,<br />
            Buildings Alyssa, Begonia &<br />
            Clove Embassy Tech Village,<br />
            Outer Ring Road, Devarabeesanahalli Village,<br />
            Bengaluru, 560103,<br />
            Karnataka, India
          </p>
          <div className="social-icons-wrapper">
            <span className="social-title">Social:</span>
            <div className="social-icons">
              <a href="#facebook" className="icon">facebook</a>
              <a href="#twitter" className="icon">twitter</a>
              <a href="#youtube" className="icon">youtube</a>
              <a href="#instagram" className="icon">instagram</a>
            </div>
          </div>
        </div>

        <div className="footer-column address-column">
          <h3>Registered Office Address:</h3>
          <p>
            Flipkart Internet Private Limited,<br />
            Buildings Alyssa, Begonia &<br />
            Clove Embassy Tech Village,<br />
            Outer Ring Road, Devarabeesanahalli Village,<br />
            Bengaluru, 560103,<br />
            Karnataka, India<br />
            CIN : U51109KA2012PTC066107<br />
            Telephone: <a href="tel:04445614700" className="phone-link">044-45614700</a> / <a href="tel:04467415800" className="phone-link">044-67415800</a>
          </p>
        </div>

      </div>

      {/* Bottom Section: Commercial Info & Payment Gateways */}
      <div className="footer-bottom-bar">
        <div className="bottom-links">
          <a href="#seller"><span className="briefcase-icon">💼</span> Become a Seller</a>
          <a href="#advertise"><span className="star-icon">⭐</span> Advertise</a>
          <a href="#giftcards"><span className="gift-icon">🎁</span> Gift Cards</a>
          <a href="#helpcenter"><span className="help-icon">❓</span> Help Center</a>
        </div>
        
        <div className="copyright-text">
          © 2007-2026 Flipkart.com
        </div>

        <div className="payment-methods">
          <span className="payment-card-img">Visa</span>
          <span className="payment-card-img">Mastercard</span>
          <span className="payment-card-img">RuPay</span>
          <span className="payment-card-img">NetBanking</span>
          <span className="payment-card-img">EMI Options</span>
        </div>
      </div>
    </footer>



















    </div>
  );
}

export default App;
