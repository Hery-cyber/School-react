import Header from '../components/Header'
import Footer from '../components/Footer'

function Activities() {
  return (
    <>
      <Header />

      <section className='section-padding container'>
        <div className='section-title'>
          <span></span>
          <h2>Activities</h2>
        </div>

        <div className='activities-grid'>
          <div className='activity-card'>
            <h4>Science Club</h4>
          </div>

          <div className='activity-card'>
            <h4>Sports</h4>
          </div>

          <div className='activity-card'>
            <h4>Music & Arts</h4>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Activities