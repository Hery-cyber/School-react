function Hero() {
  return (
    <section className='hero'>
      <div
        className='hero-slide active'
        style={{
          backgroundImage: "url('/images/DSC0122-scaled.jpg')"
        }}
      >
        <div className='hero-overlay'>
          <div className='hero-content'>
            <h1>Shape Your Future</h1>
            <p>
              MGM Public School – Excellence in Education.
            </p>

            <a href='/about' className='btn btn-primary'>
              Discover More
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero