import axios from "axios"
import react,{useState} from "react"
import {Link,useNavigate} from "react-router"

const UserSignup = ()=>{
    const [fromData,setFromData] = useState({
        firstName: '',
        middleName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        password: '',
        confirmPassword: ''
    });
    const [isLoading,setIsLoading]= useState(false);
    const navigate = useNavigate();

    const handleChange = (e)=>{
        setFromData({
            ...fromData,
            [e.target.name]:e.target.value
        });
    };

    const handleSubmit = async (e)=>{
        e.preventDefault();

        if(fromData.confirmPassword !== fromData.password){
            alert("Password do not match");
            return;
        }
        setIsLoading(true);

        try{
           const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/clientAuth/signup`,fromData);
            if(response.status ===200){
                navigate('/userSignin');
            }
        }catch (error){
            console.error('Signup error:', error);
            alert('Signup failed. Please try again.');

        }finally{
            setIsLoading(false);
        }
    };


    return(
         <div className="user-signup-container">
            <div className="user-signup-content">
                <div className="signup-intro">
                    <div className="logo">

                      <i className="fas fa-car-side"></i>
                       <i className="fas fa-exchange-alt text-green-500 text-3xl"></i>
                        <span>Network International General Trading</span>
                    </div>
                 <h1>Fast,reliable and quality services-looking for that? We are your best choice!</h1>
                 <p>Create an account to get started with our services</p>      
                 <div className="benefits">
                    <div className="benifit-item">
                        <i className="fas fa-exchange-alt text-yellow-500 text-2xl"></i>
                        <span>24/7</span>
                    </div>
                 </div>
                </div>

                <div className="signuo-form-wrapper">
                    <div className="form-header">
                        <h2>Create User Account</h2>
                        <p>Please provide your information to get started</p>
                    </div>

                    <form onSubmit={handleSubmit} className="user-signup-form">
                        <div className="name-fields">
                          <div className="input-group">
                            <label htmlFor="firstName">First Name*</label>
                            <input 
                                type="text"
                                id="firstName"
                                name="firstName"
                                value={fromData.firstName}
                                onChange={handleChange}
                                required
                                disabled={isLoading}
                                placeholder="John"
                                />
                                </div>
                            <div className="input-group">
                <label htmlFor="middleName">Middle Name</label>
                <input
                  type="text"
                  id="middleName"
                  name="middleName"
                  value={formData.middleName}
                  onChange={handleChange}
                  disabled={isLoading}
                  placeholder="Michael"
                />
              </div>
              
              <div className="input-group">
                <label htmlFor="lastName">Last Name *</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  placeholder="Doe"
                />
              </div>
            </div>
            
            <div className="input-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={isLoading}
                placeholder="your.email@example.com"
              />
            </div>

            <div className="input-group">
              <label htmlFor="phoneNumber">Phone Number *</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
                disabled={isLoading}
                placeholder="+1 (555) 123-4567"
              />
            </div>
            
            <div className="password-fields">
              <div className="input-group">
                <label htmlFor="password">Password *</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  placeholder="Create a strong password"
                />
              </div>
              
              <div className="input-group">
                <label htmlFor="confirmPassword">Confirm Password *</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  placeholder="Confirm your password"
                />
                   </div>
             </div>
         <div className="terms-agreement">
              <input 
                type="checkbox" 
                id="terms" 
                required 
                disabled={isLoading}
              />
              <label htmlFor="terms">
                I agree to the <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>
              </label>
            </div>
                        <button 
              type="submit" 
              className={`signup-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Creating Account...
                </>
              ) : (
                <>
                  <i className="fas fa-user-plus"></i>
                  Create Account
                </>
              )}
            </button>
          </form>
          
          <div className="signin-redirect">
            <p>Already have an account? <Link to="/userSignin">Sign In</Link></p>
          </div>

          <div className="lawyer-redirect">
            <div className="divider">
              <span>Are you a lawyer?</span>
            </div>
            <button 
              className="lawyer-btn"
              onClick={() => navigate('/lawyerSignup')}
              disabled={isLoading}
            >
              <i className="fas fa-gavel"></i>
              Register as a Lawyer
            </button>
          </div>
            
        </div>
    </div> 
    
      <style jsx>{`
        .user-signup-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%); /* watery gradient */
          padding: 2rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .user-signup-content {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          max-width: 1200px;
          width: 100%;
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 15px 35px rgba(0,0,0,0.1);
        }

        .signup-intro {
          background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); /* green + water blue */
          color: white;
          padding: 3rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .signup-intro h1 {
          font-size: 2.2rem;
          margin-bottom: 1.5rem;
          line-height: 1.3;
          font-weight: 600;
        }

        .signup-intro p {
          margin-bottom: 2rem;
          font-size: 1.1rem;
          opacity: 0.95;
        }

        .signup-intro .logo i {
          margin-right: 0.5rem;
          font-size: 2rem;
        }

        .benefit-item i {
          color: #fff;
        }

        .signup-form-wrapper {
          padding: 3rem;
        }

        .form-header h2 {
          color: #f97316; /* orange for headings */
        }

        .signup-btn {
          background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
          color: white;
          border: none;
          padding: 1.1rem;
          border-radius: 6px;
          font-size: 1.05rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.7rem;
          transition: all 0.3s ease;
        }

        .signup-btn:hover:not(:disabled) {
          transform: translateY(-2px);
        }

        .signup-btn.loading {
          background: linear-gradient(135deg, #6c757d 0%, #495057 100%);
        }

        .lawyer-btn {
          border: 2px solid #f97316; /* orange border */
          color: #f97316;
        }

        .lawyer-btn:hover:not(:disabled) {
          background: #f97316;
          color: white;
        }
      `}</style>

      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css" />
 </div> 
    )

}

export default UserSignup;