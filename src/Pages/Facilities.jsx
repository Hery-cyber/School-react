import Header from '../components/Header'
import Footer from '../components/Footer'

function Facilities() {
  return (
    <>
      <Header />

      <section className='section-padding container'>
        <div className='section-title'>
          <span></span>
          <h2>Facilities</h2>
        </div>

        <div className='card-grid'>
          <div className='card'>
            <div
              className='card-img'
              style={{
                backgroundImage:
                  "url('https://mgmpublicschool.edu.in/wp-content/uploads/2019/05/clab-1024x576.jpg')"
              }}
            ></div>

            <div className='card-body'>
              <h3>Computer Lab</h3>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Facilities