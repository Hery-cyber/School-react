import Header from '../components/Header'
import Footer from '../components/Footer'

function Contact() {
  return (
    <>
      <Header />

      <section className='section-padding container'>
        <div className='section-title'>
          <span></span>
          <h2>Contact Us</h2>
        </div>

        <div className='contact-container'>
          <form className='form-grid'>
            <div className='form-group'>
              <label>Full Name</label>
              <input type='text' placeholder='Your Name' />
            </div>

            <div className='form-group'>
              <label>Email</label>
              <input type='email' placeholder='Your Email' />
            </div>

            <div className='form-group full-width'>
              <label>Message</label>
              <textarea rows='5'></textarea>
            </div>

            <div className='form-group full-width'>
              <button className='btn btn-primary'>
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Contact