import Header from '../components/Header'
import Footer from '../components/Footer'
import Hero from '../components/Hero'

function Home() {
  return (
    <>
      <Header />

<div id="home">
      <Hero />

      <section className='section-padding container'>
        <div className='section-title'>
          <span></span>
          <h2>Welcome to MGM Public School</h2>
        </div>

        <div className='card-grid'>
          <div className='card'>
            <div className='card-body'>
              <h3>Academic Excellence</h3>
              <p>
                We provide high-quality CBSE education with modern learning.
              </p>
            </div>
          </div>

          <div className='card'>
            <div className='card-body'>
              <h3>Modern Campus</h3>
              <p>
                Spacious classrooms, laboratories, and sports facilities.
              </p>
            </div>
          </div>

          <div className='card'>
            <div className='card-body'>
              <h3>Student Activities</h3>
              <p>
                Clubs, arts, sports, and leadership programs.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div><Footer />
    </>
  )
}

export default Home