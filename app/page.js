'use client';

import { useState } from 'react';

export default function Home() {
  const [birthDate, setBirthDate] = useState('');
  const [age, setAge] = useState(null);
  const [error, setError] = useState('');

  const calculateAge = () => {
    setError('');
    
    if (!birthDate) {
      setError('Please enter your birth date');
      return;
    }

    const birth = new Date(birthDate);
    const today = new Date();

    if (birth > today) {
      setError('Birth date cannot be in the future');
      return;
    }

    // Calculate age components
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    // Calculate total days
    const timeDiff = today - birth;
    const totalDays = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const totalHours = Math.floor(timeDiff / (1000 * 60 * 60));
    const totalMinutes = Math.floor(timeDiff / (1000 * 60));
    const totalSeconds = Math.floor(timeDiff / 1000);

    // Calculate next birthday
    let nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < today) {
      nextBirthday = new Date(today.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }
    const daysUntilBirthday = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));

    setAge({
      years,
      months,
      days,
      totalDays,
      totalHours,
      totalMinutes,
      totalSeconds,
      daysUntilBirthday,
      nextBirthdayAge: years + (nextBirthday > today ? 1 : 0)
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <main className="w-full max-w-4xl">
        {/* Hero Title */}
        <div className="text-center mb-12">
          <h1 
            className="font-heading text-5xl md:text-7xl font-bold mb-4 neon-text holographic bg-clip-text text-transparent"
            style={{ 
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            AGE CALCULATOR
          </h1>
          <p className="text-lg md:text-xl font-body text-[var(--light-gray)] tracking-wider">
            [ TEMPORAL ANALYSIS SYSTEM v2.077 ]
          </p>
          <div className="mt-4 h-[2px] w-32 mx-auto holographic"></div>
        </div>

        {/* Calculator Card */}
        <div className="glass neon-border rounded-lg p-8 md:p-12 pulse-glow">
          <div className="space-y-8">
            {/* Input Section */}
            <div>
              <label 
                htmlFor="birthdate" 
                className="block text-sm font-heading uppercase tracking-widest mb-3 text-[var(--neon-cyan)]"
              >
                Enter Birth Date
              </label>
              <input
                id="birthdate"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full bg-[var(--dark-gray)] border-2 border-[var(--electric-purple)] text-[var(--neon-cyan)] rounded-lg px-6 py-4 font-body text-lg focus:outline-none focus:border-[var(--hot-pink)] focus:shadow-[0_0_20px_var(--hot-pink-glow)] transition-all duration-300"
                style={{
                  colorScheme: 'dark'
                }}
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-[var(--dark-gray)] border-2 border-[var(--hot-pink)] rounded-lg p-4 neon-text-pink text-center font-body">
                ⚠ {error}
              </div>
            )}

            {/* Calculate Button */}
            <button
              onClick={calculateAge}
              className="w-full bg-gradient-to-r from-[var(--electric-purple)] to-[var(--hot-pink)] text-white font-heading text-xl uppercase tracking-widest py-5 rounded-lg hover:shadow-[0_0_30px_var(--hot-pink-glow)] transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              ▶ Calculate Age
            </button>

            {/* Results Display */}
            {age && (
              <div className="mt-8 space-y-6 animate-[fadeIn_0.5s_ease-in]">
                {/* Main Age Display */}
                <div className="bg-[var(--dark-gray)] neon-border-purple rounded-lg p-6">
                  <h2 className="font-heading text-sm uppercase tracking-widest text-[var(--electric-purple)] mb-4">
                    Current Age
                  </h2>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-4xl md:text-5xl font-bold neon-text-purple font-heading">
                        {age.years}
                      </div>
                      <div className="text-sm text-[var(--light-gray)] mt-2 font-body">YEARS</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl md:text-5xl font-bold neon-text-purple font-heading">
                        {age.months}
                      </div>
                      <div className="text-sm text-[var(--light-gray)] mt-2 font-body">MONTHS</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl md:text-5xl font-bold neon-text-purple font-heading">
                        {age.days}
                      </div>
                      <div className="text-sm text-[var(--light-gray)] mt-2 font-body">DAYS</div>
                    </div>
                  </div>
                </div>

                {/* Total Time Lived */}
                <div className="bg-[var(--dark-gray)] neon-border-pink rounded-lg p-6">
                  <h2 className="font-heading text-sm uppercase tracking-widest text-[var(--hot-pink)] mb-4">
                    Total Time Lived
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl md:text-3xl font-bold neon-text font-heading">
                        {age.totalDays.toLocaleString()}
                      </div>
                      <div className="text-xs text-[var(--light-gray)] mt-1 font-body">DAYS</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl md:text-3xl font-bold neon-text font-heading">
                        {age.totalHours.toLocaleString()}
                      </div>
                      <div className="text-xs text-[var(--light-gray)] mt-1 font-body">HOURS</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl md:text-3xl font-bold neon-text font-heading">
                        {age.totalMinutes.toLocaleString()}
                      </div>
                      <div className="text-xs text-[var(--light-gray)] mt-1 font-body">MINUTES</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl md:text-3xl font-bold neon-text font-heading">
                        {age.totalSeconds.toLocaleString()}
                      </div>
                      <div className="text-xs text-[var(--light-gray)] mt-1 font-body">SECONDS</div>
                    </div>
                  </div>
                </div>

                {/* Next Birthday Countdown */}
                <div className="bg-[var(--dark-gray)] neon-border rounded-lg p-6">
                  <h2 className="font-heading text-sm uppercase tracking-widest text-[var(--neon-cyan)] mb-4">
                    Next Birthday Countdown
                  </h2>
                  <div className="text-center">
                    <div className="text-5xl md:text-6xl font-bold neon-text-green font-heading">
                      {age.daysUntilBirthday}
                    </div>
                    <div className="text-sm text-[var(--light-gray)] mt-2 font-body">
                      DAYS UNTIL YOU TURN {age.nextBirthdayAge}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-[var(--light-gray)] font-body text-sm">
          <p>[ POWERED BY QUANTUM TEMPORAL ALGORITHMS ]</p>
        </div>
      </main>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
