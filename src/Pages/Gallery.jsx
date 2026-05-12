import Header from '../components/Header'
import Footer from '../components/Footer'

function Gallery() {
  return (
    <>
      <Header />

      <section className='section-padding container'>
        <div className='section-title'>
          <span></span>
          <h2>Gallery</h2>
        </div>

        <div className='card-grid'>
          <img src='/images/DSC0122-scaled.jpg' alt='' />
          <img src='/images/DSC0123-scaled.jpg' alt='' />
          <img src='/images/DSC0125-scaled.jpg' alt='' />
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Gallery