function Logcheck({isLoggedIn}) {
    console.log("isLoggedIn: ", isLoggedIn);
    return(
        <h2> {isLoggedIn ? "Thanks for logging in!": "Please login!"}</h2>
    )
}
export default Logcheck;
