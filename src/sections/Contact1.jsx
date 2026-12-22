import MailCard from './MailCard';
 import { AiOutlineMail, AiFillPhone } from 'react-icons/ai';
import { BiSolidLocationPlus } from 'react-icons/bi';
import React, { useRef, useState } from "react";
import emailjs from '@emailjs/browser'
import validator from 'validator';
const Contact1 = () => {
	const [emailError, setEmailError] = useState('')
	const validateEmail = (e) => {
	  var email = e.target.value
	
	  if (validator.isEmail(email)) {
		setEmailError('')
	  } else {
		setEmailError('Please enter a valid email address.')
	  }
	}
	const [result,setResult]=useState(false);
	const form = useRef();
	const sendEmail = (e) => {
	  e.preventDefault();
   if(emailError==' Email is invaild ')
   return
  
  emailjs.sendForm('service_vzr714e', 'template_ece8zxe', form.current, 'tJLXI8yBeGmTeQAao')
		.then((result) => {
			console.log(result.text);
		}, (error) => {
			console.log(error.text);
		});
		e.target.reset();
		setResult(true);
		setTimeout(() => {
		  setResult(false);
		}, 4000);
  
  
  
  
	  
   }; 
  
	return (
		<div className='contact-page container section'>
			<div className='wrapper w-100'>
			 
				 
				<div className='contact-form'>
					<div className='card'>
						<h2  >
							Let&apos;s work <span className='blue'>together
                      {!emailError && result?  " Done ! 🎉  ":null}
                    	 
       {emailError} 
							</span>
						</h2>

 

						<form ref={form} onSubmit={sendEmail}action=''>
							<div className='form-group'>
								<input type='text' 
							 
								 name="fullName"
								 required
								
								
								  id='' placeholder='Your name' />
							</div>
							<div className='form-group'>
								<input id='' placeholder='Your email'
								
								onChange={(e) => validateEmail(e)}
                   
								className="input100"
								type="text"
								name="email"
								required/>
							</div>
							<div className='form-group'>
								<input type='text'   id='' 	required	name="sub" placeholder='Subject' />
							</div>
							<div className='form-group'>
								<textarea
									type='text'
									 
									id=''
									name="message"
								required
									placeholder='Your message'
									cols={40}
									rows={8}
								/>
							</div>
							<div className='form-group'>
								<button className='btn7'>Send message</button>
							</div>
	
		    
						</form>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Contact1;