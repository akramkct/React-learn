import React from 'react'
import './App.css'
import Card from './components/Card.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Card2 from './components/Card2.jsx'



function App() {

  const jobOpenings = [
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/055/210/890/non_2x/meta-logo-square-rounded-meta-logo-meta-logo-free-download-free-png.png",
    companyName: "Meta",
    timeOfJobPosting: "1 day ago",
    position: "Software Engineer, Backend",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://pngdownload.io/wp-content/uploads/2023/12/Apple-Logo-Iconic-Tech-Brand-Symbol-PNG-Transparent-Representation-of-Innovation-and-Design-jpg.webp",
    companyName: "Apple",
    timeOfJobPosting: "3 days ago",
    position: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$88/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlO3mbqCNpAI2OZgidG5eMTV9FqoLb1kaY3RMvEo-7jaGd6AtkCLoEoXM&s=10",
    companyName: "Amazon",
    timeOfJobPosting: "1 week ago",
    position: "Cloud Support Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$52/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://pngdownload.io/wp-content/uploads/2025/06/Netflix-Logo-Streaming-Platform-PNG.webp",
    companyName: "Netflix",
    timeOfJobPosting: "2 weeks ago",
    position: "Data Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://thumbs.dreamstime.com/b/google-logo-vector-format-white-background-illustration-407571048.jpg",
    companyName: "Google",
    timeOfJobPosting: "5 days ago",
    position: "Product Manager, YouTube",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$105/hr",
    location: "Gurugram, India"
  },
  {
    brandLogo: "https://icon2.cleanpng.com/20180324/hve/kisspng-microsoft-office-365-business-company-computer-sof-microsoft-5ab6ffad7ea365.7460510615219424455187.jpg",
    companyName: "Microsoft",
    timeOfJobPosting: "2 days ago",
    position: "Azure DevOps Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$76/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0R0yq79D-YBqYWDxYErWMgWDhSPEhsEyu9v3tbs9XydLk6E4SUcJtW_FZ&s=10",
    companyName: "NVIDIA",
    timeOfJobPosting: "6 days ago",
    position: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://graphicsprings.com/wp-content/uploads/2023/07/image-173.png",
    companyName: "Tesla",
    timeOfJobPosting: "4 days ago",
    position: "Embedded Systems Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$82/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/050/816/820/small_2x/uber-transparent-icon-free-png.png",
    companyName: "Uber",
    timeOfJobPosting: "12 hours ago",
    position: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$58/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgo4zvLsWi4K07eQWsf_Vy6PmXxvvcmFNOmMweSrRBwv35INGdv5AqXyA&s=10",
    companyName: "Airbnb",
    timeOfJobPosting: "2 weeks ago",
    position: "Product Designer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$65/hr",
    location: "Remote, India"
  }
];


  return (
    <>
      
      <Navbar />
      <Card user="Akram" />
      <Card user="Muaz" age={2}  />

      <div className='jobOpening'>
        {jobOpenings.map((ele) => (
          <Card2 companyName={ele.companyName} timeOfJobPosting={ele.timeOfJobPosting} position={ele.position} tag1={ele.tag1} tag2={ele.tag2} pay={ele.pay} location={ele.location} brandLogo={ele.brandLogo}   />
        ))}
      </div>
      
      <Footer />
      
    </>
  );
}

export default App
