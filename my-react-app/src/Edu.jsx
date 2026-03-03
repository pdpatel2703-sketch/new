import React from "react";
function Education(){
    return(
        <div>
            <table border="2" className="tbl">
        <tr>
        <th>NO</th>
        <th>COURSE</th>
        <th>BOARD/UNIVERSITY</th>
        <th>SCHOOL/COLLEGE</th>
        <th>PASSING YEAR</th>
        <th>PERCENTAGE(%)</th>
        </tr>
        <tr>
            <td>1</td>
            <td>10th</td>
            <td>gujarat board-gandhinagar</td>
            <td>om shanti vidhayalaya</td>
            <td>2020</td>
            <td>78.83%</td>
        </tr>
        <tr>
            <td>2</td>
            <td>12th</td>
            <td>gujarat board-gandhinagar</td>
            <td>om shanti vidhayalaya</td>
            <td>2022</td>
            <td>84.14%</td>
        </tr>
        <tr>
            <td>3</td>
            <td>BCA</td>
            <td>gujarat university-ahmedabad</td>
            <td>JG collage of computer application</td>
            <td>2025</td>
            <td>TY sem5:80.71%<br/>TY sem6:78.57%</td>
        </tr>
    
        </table>
        </div>

    )
}
export default Education;