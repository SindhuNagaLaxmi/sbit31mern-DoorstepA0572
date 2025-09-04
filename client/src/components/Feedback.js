import React from 'react'
import feedback from './feedback.json'
// javascript variables, codes , functions,etc..
const Feedback = () => {
  return (
    <div>
        Feedback
         <ul>
        {feedback.map((feed) => (
          <li key={feed.feedback_id} style={{ marginBottom: "15px" }}>
            <p>{feed.product_id}</p>
            <h3><p>{feed.rating}</p></h3>
            <p><strong>Comment:</strong> ${feed.comment}</p>
            <p><strong>Date_Submitted:</strong> {feed.date_submitted}</p>
            <p><strong>Recommended:</strong> {feed.recommended}</p>
          </li>
        ))}
      </ul>
    </div>
        
  )
}

export default Feedback