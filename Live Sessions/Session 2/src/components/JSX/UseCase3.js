function UseCase3() {

    const loggedIN = true;
    return ( 
        <div>
            <button>{loggedIN? 'Logout':'Login'}</button>
            <h3>
                {loggedIN?'welcome user to our dashboard':'Login to our portal to access Dashboard'}
            </h3>
        </div>
     );
}

export default UseCase3;