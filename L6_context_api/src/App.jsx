import { useState } from "react";
import College from './components/College'
import './App.css'
import SubjectContext from './contextData';
function App() {
  const [subject, setSubject] = useState('');
  return (
    <div style={{backgroundColor:'yellow',padding:'10px' }} >
      <SubjectContext.Provider value={subject}>
        <h1>App Component- Context API</h1>
        <select className="form-select" name="subject" id="subject" 
            onChange={(e)=>setSubject(e.target.value)} value={subject}>    
                <option value="">Select subject</option>
                <option value="English">English</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="History">History</option>
            </select>
            <button onClick={()=>setSubject('')}>Clear Subject</button>
        <College />
      </SubjectContext.Provider>
     </div>
  )
}
export default App
