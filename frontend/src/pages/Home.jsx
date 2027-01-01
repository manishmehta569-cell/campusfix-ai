import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Card from '../components/Card'
import Footer from '../components/Footer'

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mx-6 mt-6">

        <Card
          title="Report an Issue"
          description="Submit your campus complaints easily."
        />

        <Card
          title="Track Complaint"
          description="Check the status of your complaints."
        />

      </div>

      <Footer />
    </div>
  )
}

export default Home