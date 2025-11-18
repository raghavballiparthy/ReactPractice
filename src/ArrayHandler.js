function ArrayHanlder ({tasks}) {
    return(
        <ul>
            {tasks.map((tasks,index) => (
                <li key={index}>{tasks} 
                </li>
                )
            )}
        </ul>
    )
}
export default ArrayHanlder;

