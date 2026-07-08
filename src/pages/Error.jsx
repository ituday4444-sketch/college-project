import img from '../assets/404-image.jpg';
import React from 'react';

 function Error(){
     return (
        <div>
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            <img src={img} alt="404 Error" imgsize="medium" />
        </div>
    );

}
   export default Error
   