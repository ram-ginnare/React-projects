import Student from "./Student";
import { useContext } from "react";
import subjectContext from "../contextData";
function   Class() {
    const subject = useContext(subjectContext);
    return (
        <div className="bg-green-500">
            <h2>Class Components & Context Value: {subject}</h2>
            <Student /> 
        </div>
    );
}   
export default Class;