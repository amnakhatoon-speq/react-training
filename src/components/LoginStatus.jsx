const LoginStatus = () => {
  const isLoggedIn = true;
  const isLoggin = false;

  let message;

  if (isLoggedIn) {
    message = <h2>Welcome User</h2>;
  } else {
    message = <h2>Please Login User</h2>;
  }

  return <div>

    {isLoggin ? (
      <h3>Wlcome User</h3>
    ):(
      <h3>Please Login</h3>
    )}
    
    <h3>{message}</h3>
    
    </div>;
};

export default LoginStatus;
