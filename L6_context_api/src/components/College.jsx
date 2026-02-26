import Class from "./Class";
import { useContext } from "react";
import subjectContext from "../contextData";
function College() {
    const subject = useContext(subjectContext);
    return (
        <div className="bg-purple-500">
            <h2>College Components & Context Value: {subject}</h2>
            <Class/>   
        </div>
    );
}
export default College;