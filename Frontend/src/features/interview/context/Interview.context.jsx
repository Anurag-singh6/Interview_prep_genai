import { useState } from "react";
import { InterviewContext } from "./interview.context";

export const InterviewProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [interviewReports, setInterviewReports] = useState(null);
    const [reports, setReports] = useState([]);

    return (
        <InterviewContext.Provider
            value={{
                loading,
                setLoading,
                interviewReports,
                setInterviewReports,
                reports,
                setReports,
            }}
        >
            {children}
        </InterviewContext.Provider>
    );
};