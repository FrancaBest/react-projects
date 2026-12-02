import { useState } from 'react'
import './App.css'

export function EventRSVPForm() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [numberOfAtt, setNumberOfAtt] = useState('');
  const [dietaryPrefs, setDietaryPrefs] = useState('');
  const [additionalGuest, setAdditionalGuest] = useState('');
   const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmittedData({
      name,
      email,
      numberOfAtt,
      dietaryPrefs,
      additionalGuest,
    });
  };
  
 return (
    <div className='form-wrap'>
      <h2>Event RSVP Form</h2>
      <div>
        <form onSubmit={handleSubmit}>
          <label>
            Name:
            <input 
            type='text'
            value={name}
            onChange={e => setName(e.target.value)}
             required
             placeholder='Your Name'
            />
          </label>

          <label>
            Email:
            <input
            type='email' 
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            placeholder='Your Email'
            />
          </label>

          <label>
            Number of Attendees:
            <input
            type='number'
            min='1' 
            value={numberOfAtt}
            onChange={e => setNumberOfAtt(e.target.value)}
            required
            placeholder='Number of Attendees'
            />
          </label>

          <label>
            Diatery Preferences:
            <input
            type='text'
            value={dietaryPrefs}
            onChange={e => setDietaryPrefs(e.target.value)}
            placeholder='Diatery Preferences (Optional)'
            />
          </label>
          
          <label>
            Bringing additional guests?
            <input 
            type='checkbox' 
            checked={additionalGuest}
            onChange={e => setAdditionalGuest(e.target.checked)}
            />
          </label>

          <button type='submit'>Submit</button>

          {submittedData && (
          <div className='rsvp-sumarry'>
            <h3>RSVP Submitted!</h3>

            <p><strong>Name:</strong> {submittedData.name}</p>

            <p><strong>Email:</strong> {submittedData.email}</p>

            <p><strong>Number of Attendees:</strong> {submittedData.numberOfAtt}</p>

            <p>
              <strong>Dietary Preferences:</strong>{" "}
              {submittedData.dietaryPrefs || "None"}
            </p>

            <p>
              <strong>Bringing additional guests:</strong>{" "}
              {submittedData.additionalGuest? 'Yes' : 'No'}
              </p>
            </div>
            )}

        
        </form>
      </div>
    </div>
 )
}