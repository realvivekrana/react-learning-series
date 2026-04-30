import logo from '../../assets/logo.jpg';
import '../../assets/mystyle.css';

function UseCase2 () {

    const name = "Skill Academy"
    return ( 
        <>
        <h2 className='temp'>Welcome to {name}</h2>
        <img src={logo} alt='logo' height='200' widthe='200'/>
        </>
     );
}

export default UseCase2;