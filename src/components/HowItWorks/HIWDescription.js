import React from 'react';
import GradientDescription from './GradientDescription';
import { Link } from 'react-router-dom';

const HIWDescription = () => {
    return (
        <>
            <div className="w-full bg-[#FAFFE7] py-8 sm:py-12 md:py-16 lg:py-[100px]">
                <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-[100px]">
                    <div className="flex flex-col items-center text-center w-full">
                        <h1 
                            style={{
                                fontFamily: '"Bricolage Grotesque", sans-serif',
                                fontWeight: 520,
                                lineHeight: '120%',
                            }}
                            className="text-2xl sm:text-3xl md:text-4xl lg:text-[64px] text-[#211F20] mb-6 sm:mb-8 md:mb-12 lg:mb-[100px] w-full"
                        >
                            How It Works
                        </h1>
                        <div className="flex flex-col items-center text-center gap-4 sm:gap-6 md:gap-8 lg:gap-[50px] w-full">
                            {/* Step 1 */}
                            <GradientDescription 
                                headerText="Register for a Circuit Event"
                                bodyText="Browse upcoming events in your area, choose the age group that feels right for you, and reserve your spot. Your Circuit account will be created automatically when you register."
                                gradientColors={{
                                    inside: "#79FFC7",
                                    outside: "#FFF9A1"
                                }}
                            />
                            
                            {/* Step 2 */}
                            <GradientDescription 
                                headerText="Find a Speed Date in Your City"
                                bodyText="Explore upcoming in-person speed dating events and choose the one that works for you. Your next great conversation could be closer than you think."
                                gradientColors={{
                                    inside: "#8EFF7A",
                                    outside: "#D7FFF8"
                                }}
                            />
                            
                            {/* Step 3 */}
                            <GradientDescription 
                                headerText="Show Up and Connect"
                                bodyText="Arrive ready to meet new people! Follow your assigned pairings and conversation prompts on your phone as you enjoy a series of quick, engaging face-to-face conversations."
                                gradientColors={{
                                    inside: "#B0EEFF",
                                    outside: "#E7E9FF"
                                }}
                            />
                            
                            {/* Step 4 */}
                            <GradientDescription 
                                headerText="Select Up to 3 Connections"
                                bodyText="After the event, choose up to 3 people you'd like to get to know better. If they choose you too, it's a spark! You'll unlock messaging through Circuit and can keep the conversation going."
                                gradientColors={{
                                    inside: "#B4FFF2",
                                    outside: "#E1FFD6"
                                }}
                            />
                        </div>
                        
                        {/* 🔥 Updated button to link to /events */}
                        <Link to="/events" className="inline-block mt-6 sm:mt-8 md:mt-12 lg:mt-[100px]">
                            <button
                                style={{
                                    background: '#211F20',
                                    borderRadius: '8px',
                                    color: '#FAFFE7',
                                    fontFamily: 'Poppins, sans-serif',
                                    fontSize: '16px',
                                    fontWeight: 500,
                                    lineHeight: 'normal',
                                    padding: '12px 28px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    border: 'none',
                                    textAlign: 'center',
                                    boxShadow: 'none',
                                    gap: '8px',
                                    transition: 'all 0.3s',
                                    cursor: 'pointer',
                                }}
                                onMouseOver={(e) => e.currentTarget.style.opacity = '0.6'}
                                onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
                                className="transition-colors hover:scale-110 transition-transform"
                            >
                                Sign up now
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
};

export default HIWDescription;