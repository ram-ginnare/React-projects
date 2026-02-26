import { useContext } from "react";
import subjectContext from "../contextData";
function Subject() {
    const subject = useContext(subjectContext);
    return (
        <div className="bg-red-500">
            <h3>Subject Components & Subject: {subject}</h3> 
        </div>
    );
}       
export default Subject;