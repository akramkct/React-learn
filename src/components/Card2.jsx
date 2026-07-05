import React from 'react'
import {Bookmark} from 'lucide-react'

function Card2(props) {
    console.log(props);
  return (
    <div className='Card2'>
        <div className='top'>
            <img className='logo' src={props.brandLogo} alt="image" />
            <button>Save<Bookmark /></button>
        </div> 
        <div className='center'>
              <h4>{props.companyName}<span>{props.timeOfJobPosting}</span></h4>
              <h3>{props.position}</h3>
              <p><span>{props.tag1}</span> <span>{props.tag2}</span></p>
        </div>
        <div className='bottom'>
            <div>
                <h3>{props.pay}</h3>
                <p>{props.location}</p>
            </div>
            <div>
                <button>Apply Now</button>
            </div>
        </div>   
    </div>
  )
}

export default Card2