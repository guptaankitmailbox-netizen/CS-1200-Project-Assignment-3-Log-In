import React, { useState, useCallback } from 'react';
import { Mail, Lock, User, ArrowLeft, Search, Heart, Home, User as UserIcon, Settings, Banana, Leaf, Droplet, Coffee, Lightbulb } from 'lucide-react';

// --- CONFIGURATION & STYLES ---

// Custom colors based on the image provided
const COLORS = {
  primaryDark: '#074327', // Dark Olive Green (Headers, Text, Footer)
  secondaryLight: '#FFF0CC', // Pale Khaki/Beige (Main Background)
  accentButton: '#074327', // Muted Light Green (Button Fill)
  whiteInput: '#FFFFFF', // Input Field Background
};

// Font styling looks like a clean, rounded sans-serif. We'll rely on Tailwind's default sans font (Inter) 
// combined with rounded corners for the friendly aesthetic.

const PAGE = {
  LOGIN: 'login',
  NEW_ACCOUNT: 'new_account',
  FORGOT_PASSWORD: 'forgot_password',
  HOME: 'home',
};

// --- REUSABLE COMPONENTS ---

// Mocked Mobile Status Bar
const MobileStatusBar = () => (
  <div className="flex justify-between items-center px-4 pt-2 pb-1 text-sm" style={{ backgroundColor: COLORS.primaryDark, color: COLORS.whiteInput }}>
    <span>9:41</span>
    <div className="flex space-x-1">
      {/* Mocked Icons for connectivity/battery */}
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 17h14" /><path d="M5 12h14" /><path d="M5 7h14" /></svg>
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" ry="2" /><line x1="21" y1="9" x2="21" y2="15" /></svg>
    </div>
  </div>
);

// Custom Input Field
const CustomInput = ({ label, type = 'text', placeholder, icon: Icon, value, onChange }) => (
  <div className="mb-4">
    <label className="block text-sm font-semibold mb-1" style={{ color: COLORS.primaryDark }}>
      {label}
    </label>
    <div className="relative">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full pl-10 pr-4 py-2 border rounded-xl focus:ring-1 focus:ring-opacity-50"
        style={{ 
          backgroundColor: COLORS.whiteInput, 
          borderColor: COLORS.accentButton, 
          color: COLORS.primaryDark,
          '--tw-ring-color': COLORS.accentButton 
        }}
      />
      {Icon && (
        <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5" style={{ color: COLORS.primaryDark }} />
      )}
    </div>
  </div>
);

// Custom Button
const CustomButton = ({ onClick, children, fullWidth = true, variant = 'primary', className = '' }) => {
  const baseClasses = 'py-3 font-bold rounded-xl transition duration-200';
  
  if (variant === 'primary') {
    return (
      <button 
        onClick={onClick} 
        className={`${baseClasses} ${fullWidth ? 'w-full' : ''} ${className} text-white hover:opacity-90 shadow-lg`}
        style={{ backgroundColor: COLORS.primaryDark, color: COLORS.whiteInput }}
      >
        {children}
      </button>
    );
  } else if (variant === 'accent') {
    return (
      <button 
        onClick={onClick} 
        className={`${baseClasses} ${fullWidth ? 'w-full' : ''} ${className} hover:opacity-80 shadow-md`}
        style={{ backgroundColor: COLORS.accentButton, color: COLORS.whiteInput }}
      >
        {children}
      </button>
    );
  }
};


// --- PAGE COMPONENTS ---

const LoginPage = ({ setView }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = useCallback(() => {
    // As per the requirement, successful login leads to the homepage.
    console.log('Attempting Login...');
    setView(PAGE.HOME);
  }, [setView]);

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: COLORS.secondaryLight }}>
      <MobileStatusBar />
      
      {/* Dark Green Header Area */}
      <div className="p-8 pb-12 rounded-b-[40px]" style={{ backgroundColor: COLORS.primaryDark, color: COLORS.whiteInput }}>
        <h1 className="text-3xl font-bold mb-1">Welcome Back</h1>
        <p className="text-sm opacity-90">Sign in to continue</p>
      </div>

      {/* Main Form Area */}
      <div className="p-6 flex-grow flex flex-col justify-start">
        <CustomInput
          label="EMAIL"
          type="email"
          placeholder="Enter your email"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <CustomInput
          label="PASSWORD"
          type="password"
          placeholder="Enter your password"
          icon={Lock}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        
        <div 
          className="text-sm font-semibold text-right mb-8 cursor-pointer hover:underline" 
          style={{ color: COLORS.primaryDark }}
          onClick={() => setView(PAGE.FORGOT_PASSWORD)}
        >
          Forgot Password?
        </div>

        <CustomButton onClick={handleLogin}>
          LOG IN
        </CustomButton>
        
      </div>
      
      {/* Dark Green Footer Area for Signup Link */}
      <div 
        className="pt-6 pb-12 flex justify-center text-sm font-bold mt-auto" 
        style={{ backgroundColor: COLORS.primaryDark, color: COLORS.whiteInput }}
      >
        <span className="opacity-80">Don't have an account?</span>
        <span 
          className="ml-1 cursor-pointer hover:underline" 
          onClick={() => setView(PAGE.NEW_ACCOUNT)}
        >
          Sign Up Instead
        </span>
      </div>

    </div>
  );
};

const NewAccountPage = ({ setView }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');

  const handleSignup = useCallback(() => {
    console.log('Attempting Signup...');
    // After account creation, redirect to login page
    setView(PAGE.LOGIN); 
  }, [setView]);  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: COLORS.secondaryLight }}>
      <MobileStatusBar />
      
      {/* Dark Green Header Area */}
      <div className="p-8 pb-12 rounded-b-[40px]" style={{ backgroundColor: COLORS.primaryDark, color: COLORS.whiteInput }}>
        <h1 className="text-3xl font-bold mb-1">Lets Get Started!</h1>
        <p className="text-sm opacity-90">Sign up to continue</p>
      </div>

      {/* Main Form Area */}
      <div className="p-6 flex-grow flex flex-col justify-start">
        <CustomInput
          label="EMAIL"
          type="email"
          placeholder="Enter your email"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <CustomInput
          label="PASSWORD"
          type="password"
          placeholder="Enter your password"
          icon={Lock}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <CustomInput
          label="USERNAME"
          type="text"
          placeholder="Enter your selected username"
          icon={User}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        
        <div className="mb-8" /> {/* Spacer */}

        <CustomButton onClick={handleSignup} variant="accent">
          SIGN UP
        </CustomButton>      </div>
      
      {/* Dark Green Footer Area for Login Link */}
      <div 
        className="pt-6 pb-12 flex justify-center text-sm font-bold mt-auto" 
        style={{ backgroundColor: COLORS.primaryDark, color: COLORS.whiteInput }}
      >
        <span className="opacity-80">Have an account?</span>
        <span 
          className="ml-1 cursor-pointer hover:underline" 
          onClick={() => setView(PAGE.LOGIN)}
        >
          Log In Instead
        </span>
      </div>

    </div>
  );
};

const ForgotPasswordPage = ({ setView }) => {
  const [email, setEmail] = useState('');

  const handleReset = useCallback(() => {
    console.log('Sending Reset Link...');
    console.log('Reset link sent to your email!');
    setView(PAGE.LOGIN);
  }, [setView]);

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: COLORS.secondaryLight }}>
      <MobileStatusBar />
      
      {/* Dark Green Header Area */}
      <div className="p-8 pb-12 rounded-b-[40px]" style={{ backgroundColor: COLORS.primaryDark, color: COLORS.whiteInput }}>
        <div className="flex items-center space-x-3 mb-4 cursor-pointer" onClick={() => setView(PAGE.LOGIN)}>
          <ArrowLeft className="h-6 w-6" />
          <h1 className="text-2xl font-bold">Forgot Password</h1>
        </div>
        <p className="text-sm opacity-90">Enter your email to receive a reset link</p>
      </div>

      {/* Main Form Area */}
      <div className="p-6 flex-grow flex flex-col justify-start">
        <CustomInput
          label="EMAIL"
          type="email"
          placeholder="Enter your email"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        
        <div className="mb-4" /> {/* Spacer */}

        <CustomButton onClick={handleReset} variant="accent">
          SEND RESET LINK
        </CustomButton>

        <p className="text-sm text-center my-4 font-medium" style={{ color: COLORS.primaryDark }}>
          Remember your password?
        </p>

        <div 
          className="text-sm font-bold text-center cursor-pointer hover:underline" 
          style={{ color: COLORS.primaryDark }}
          onClick={() => setView(PAGE.LOGIN)}
        >
          Back to Login
        </div>
        
      </div>
      
      {/* Dark Green Footer Area (Simple) */}
      <div className="pt-6 pb-12 mt-auto" style={{ backgroundColor: COLORS.primaryDark }} />
    </div>
  );
};

const HomePage = ({ setView }) => {

  const TrendingCard = ({ title, bgColor }) => (
    <div className="relative rounded-2xl overflow-hidden shadow-lg h-36 flex items-end p-4 hover:shadow-xl transition-shadow" style={{ backgroundColor: bgColor }}>
      <span className="text-base font-bold text-white tracking-wider">
        {title}
      </span>
    </div>
  );  const CategoryPill = ({ label, icon: Icon, color }) => (
    <div className="flex flex-col items-center justify-center"> 
        <div 
          className="w-20 h-20 rounded-full flex items-center justify-center shadow-lg mb-2" 
          style={{ backgroundColor: COLORS.accentButton, color: COLORS.primaryDark }}
        >
          <Icon className="h-10 w-10" />
        </div>
        <div 
          className="text-sm font-bold uppercase text-center"
          style={{ color: COLORS.primaryDark }}
        >
          {label}
        </div>
    </div>
  );


  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: COLORS.secondaryLight }}>
      <MobileStatusBar />
      
      {/* Dark Green Header Area with Greeting */}
      <div className="p-6 pb-5 rounded-b-3xl" style={{ backgroundColor: COLORS.primaryDark, color: COLORS.whiteInput }}>
        <h1 className="text-2xl font-bold mb-4">Hi, User. Find the best meal</h1>
        
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search meals..."
            className="w-full pl-10 pr-4 py-2 rounded-lg text-sm"
            style={{ backgroundColor: COLORS.whiteInput, color: COLORS.primaryDark }}
          />
          <Search 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" 
            style={{ color: COLORS.primaryDark }}
          />
        </div>
      </div>

      {/* Main Content Area - Now scrollable */}
      <div className="p-5 flex-grow overflow-y-auto">
        <h2 className="text-base font-bold mb-4" style={{ color: COLORS.primaryDark }}>
          Trending Food Searches
        </h2>        {/* Trending Cards - Grid Layout */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <TrendingCard 
            title="Chicken Salad" 
            bgColor="#556B2F"
          />
          <TrendingCard 
            title="Oat Meal" 
            bgColor="#DAA520"
          />
          <TrendingCard 
            title="Healthy Smoothie" 
            bgColor="#8B4513"
          />
          <TrendingCard 
            title="Grilled Chicken" 
            bgColor="#CD853F"
          />
        </div>        {/* Category Icons (Grid) */}
        <div className="grid grid-cols-2 gap-y-8"> 
          <CategoryPill label="LOW CARB" icon={Leaf} />
          <CategoryPill label="HIGH PROTEIN" icon={Banana} />
          <CategoryPill label="LOW CALORIE" icon={Droplet} />
          <CategoryPill label="NO SUGAR" icon={Coffee} />
        </div>

      </div>

      {/* Bottom Navigation: Home is 3rd, Search is replaced by Lightbulb */}
      <div className="h-16 flex justify-around items-center rounded-t-xl shadow-lg flex-shrink-0" style={{ backgroundColor: COLORS.primaryDark, color: COLORS.whiteInput }}>
        {/* 1. Heart (Favorites) - Inactive */}
        <Heart className="h-6 w-6 opacity-60" />
        
        {/* 2. Lightbulb (Idea/Suggest) - Inactive */}
        <Lightbulb className="h-6 w-6 opacity-60" />
        
        {/* 3. Home - Active (Moved from 2nd) */}
        <Home className="h-6 w-6" />
        
        {/* 4. User Icon - Inactive */}
        <UserIcon className="h-6 w-6 opacity-60 cursor-pointer" onClick={() => setView(PAGE.LOGIN)} /> {/* Example logout link */}
        
        {/* 5. Settings - Inactive */}
        <Settings className="h-6 w-6 opacity-60" />
      </div>

    </div>
  );
};


// --- MAIN APP COMPONENT ---

const App = () => {
  const [view, setView] = useState(PAGE.LOGIN);
  
  // Custom alert function to replace window.alert, as per constraints.
  const customAlert = (message) => {
    // A simple console log for this constrained environment
    console.log("ALERT:", message);
    // In a full React app, this would trigger a modal state.
  };

  // Temporarily override the global alert for the Forgot Password Page simulation
  const originalAlert = window.alert;
  window.alert = customAlert;

  let PageComponent;
  switch (view) {
    case PAGE.NEW_ACCOUNT:
      PageComponent = <NewAccountPage setView={setView} />;
      break;
    case PAGE.FORGOT_PASSWORD:
      PageComponent = <ForgotPasswordPage setView={setView} />;
      break;
    case PAGE.HOME:
      PageComponent = <HomePage setView={setView} />;
      break;
    case PAGE.LOGIN:
    default:
      PageComponent = <LoginPage setView={setView} />;
      break;
  }
  
  // Restore original alert function after rendering (though functionally unnecessary here, it's good practice)
  window.alert = originalAlert;

  return (
    // Outer container fixed to a typical phone screen size, allowing vertical scrolling
    <div 
      className="mx-auto w-full max-w-sm min-h-screen shadow-2xl" 
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {PageComponent}
    </div>
  );
};

export default App;