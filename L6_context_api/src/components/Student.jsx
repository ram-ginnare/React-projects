import Subject from "./Subject";
import subjectContext from "../contextData";
import { useContext } from "react";
function Student() {
    const subject = useContext(subjectContext);
    return (
        <div className="bg-blue-500">
            <h2>Student Components & Context Value: {subject}</h2>
            <Subject />
        </div>
    );
}   
export default Student;